import BlogPost from '../models/BlogPost.js';
import BlogCategory from '../models/BlogCategory.js';
import { createSlug } from '../utils/slugify.js';
import { sanitizeRichText } from '../utils/sanitize.js';
import { logAdminAction } from '../middleware/audit.js';
import { deleteMedia } from '../config/cloudinary.js';

// GET /api/admin/blogs
export const getAllBlogs = async (req, res, next) => {
  try {
    const blogs = await BlogPost.find().sort({ createdAt: -1 });
    const categories = await BlogCategory.find().sort({ name: 1 });
    res.status(200).json({ success: true, count: blogs.length, blogs, categories });
  } catch (error) {
    next(error);
  }
};

// POST /api/admin/blogs
export const createBlog = async (req, res, next) => {
  try {
    const {
      title,
      category,
      summary,
      content,
      featuredImage,
      images,
      author,
      reviewedBy,
      readTime,
      isPublished,
      seoTitle,
      seoDescription,
      tags,
    } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ success: false, message: 'Article title is required.' });
    }
    if (!category || !category.trim()) {
      return res.status(400).json({ success: false, message: 'Article category is required.' });
    }
    if (!summary || !summary.trim()) {
      return res.status(400).json({ success: false, message: 'Article summary / excerpt is required.' });
    }
    if (!content || !content.trim()) {
      return res.status(400).json({ success: false, message: 'Article content body is required.' });
    }

    let slug = createSlug(title);
    const existing = await BlogPost.findOne({ slug });
    if (existing) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    const cleanContent = sanitizeRichText(content);
    if (!cleanContent || !cleanContent.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Article content cannot be empty after HTML sanitization.',
      });
    }

    const cleanImages = Array.isArray(images)
      ? [...new Set(images.map((u) => String(u || '').trim()).filter(Boolean))]
      : [];
    const primaryImage = String(featuredImage || '').trim() || cleanImages[0] || '';
    const finalImages = primaryImage
      ? [...new Set([primaryImage, ...cleanImages])]
      : cleanImages;

    const blog = await BlogPost.create({
      title,
      slug,
      category,
      summary,
      content: cleanContent,
      featuredImage: primaryImage,
      images: finalImages,
      author: author || 'Dr. George Joseph',
      reviewedBy: reviewedBy || 'Dr. George Joseph, MS Orthopaedics, Fellowship in Arthroscopy',
      readTime: readTime || '4 min read',
      isPublished: isPublished !== undefined ? Boolean(isPublished) : true,
      publishedAt: isPublished ? new Date() : null,
      seoTitle: seoTitle || title,
      seoDescription: seoDescription || summary.slice(0, 155),
      tags: Array.isArray(tags) ? tags : [],
    });

    await logAdminAction(req, 'CREATE_BLOG', 'BlogPost', blog._id, { title: blog.title });

    res.status(201).json({ success: true, message: 'Article created successfully.', blog });
  } catch (error) {
    next(error);
  }
};

// PUT /api/admin/blogs/:id
export const updateBlog = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };

    if (updateData.content !== undefined) {
      if (!updateData.content || !updateData.content.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Article content body cannot be empty.',
        });
      }
      updateData.content = sanitizeRichText(updateData.content);
      if (!updateData.content || !updateData.content.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Article content cannot be empty after HTML sanitization.',
        });
      }
    } else {
      delete updateData.content;
    }

    const current = await BlogPost.findById(id);
    if (!current) {
      return res.status(404).json({ success: false, message: 'Article not found.' });
    }

    if (updateData.images !== undefined) {
      const cleanImages = Array.isArray(updateData.images)
        ? [...new Set(updateData.images.map((u) => String(u || '').trim()).filter(Boolean))]
        : [];
      const primary =
        String(updateData.featuredImage ?? current.featuredImage ?? '').trim() ||
        cleanImages[0] ||
        '';
      updateData.images = primary ? [...new Set([primary, ...cleanImages])] : cleanImages;
      if (!updateData.featuredImage) {
        updateData.featuredImage = primary;
      }
    }

    if (updateData.title && current.title !== updateData.title) {
      let newSlug = createSlug(updateData.title);
      const existing = await BlogPost.findOne({ slug: newSlug, _id: { $ne: id } });
      if (existing) {
        newSlug = `${newSlug}-${Date.now().toString().slice(-4)}`;
      }
      updateData.slug = newSlug;
    }

    // If featured image changed or removed, clean up old image from Cloudinary / disk
    if (
      updateData.featuredImage !== undefined &&
      current.featuredImage &&
      updateData.featuredImage !== current.featuredImage
    ) {
      await deleteMedia(current.featuredImage);
    }

    const blog = await BlogPost.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    await logAdminAction(req, 'UPDATE_BLOG', 'BlogPost', blog._id, { title: blog.title });

    res.status(200).json({ success: true, message: 'Article updated successfully.', blog });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/admin/blogs/:id
export const deleteBlog = async (req, res, next) => {
  try {
    const { id } = req.params;
    const blog = await BlogPost.findByIdAndDelete(id);

    if (!blog) {
      return res.status(404).json({ success: false, message: 'Article not found.' });
    }

    // Delete associated image from Cloudinary / disk
    if (blog.featuredImage) {
      await deleteMedia(blog.featuredImage);
    }

    await logAdminAction(req, 'DELETE_BLOG', 'BlogPost', id, { title: blog.title });

    res.status(200).json({ success: true, message: 'Article deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

// Categories CRUD
export const getBlogCategories = async (req, res, next) => {
  try {
    const categories = await BlogCategory.find().sort({ name: 1 });
    res.status(200).json({ success: true, categories });
  } catch (error) {
    next(error);
  }
};

export const createBlogCategory = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, message: 'Category name is required.' });
    }

    const slug = createSlug(name);
    const category = await BlogCategory.create({ name, slug, description });

    res.status(201).json({ success: true, category });
  } catch (error) {
    next(error);
  }
};

export const deleteBlogCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    await BlogCategory.findByIdAndDelete(id);
    res.status(200).json({ success: true, message: 'Category removed.' });
  } catch (error) {
    next(error);
  }
};

