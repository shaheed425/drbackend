import GalleryItem from '../models/GalleryItem.js';
import { logAdminAction } from '../middleware/audit.js';
import { deleteMedia } from '../config/cloudinary.js';

// GET /api/admin/gallery
export const getAllGalleryItems = async (req, res, next) => {
  try {
    const items = await GalleryItem.find().sort({ order: 1, createdAt: -1 });
    res.status(200).json({ success: true, count: items.length, items });
  } catch (error) {
    next(error);
  }
};

// POST /api/admin/gallery
export const createGalleryItem = async (req, res, next) => {
  try {
    const { title, category, imageUrl, altText, caption, year, order, isVisible } = req.body;

    if (!title || !imageUrl || !altText) {
      return res.status(400).json({
        success: false,
        message: 'Title, image URL, and descriptive alt text are required.',
      });
    }

    const item = await GalleryItem.create({
      title,
      category: category || 'Conferences',
      imageUrl,
      altText,
      caption: caption || '',
      year: year || '2026',
      order: order !== undefined ? Number(order) : 0,
      isVisible: isVisible !== undefined ? Boolean(isVisible) : true,
    });

    await logAdminAction(req, 'CREATE_GALLERY_ITEM', 'GalleryItem', item._id, { title });

    res.status(201).json({ success: true, message: 'Gallery item created.', item });
  } catch (error) {
    next(error);
  }
};

// PUT /api/admin/gallery/:id
export const updateGalleryItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    const current = await GalleryItem.findById(id);

    if (!current) {
      return res.status(404).json({ success: false, message: 'Gallery item not found.' });
    }

    // If image changed, clean up previous image from Cloudinary / disk
    if (req.body.imageUrl && current.imageUrl && req.body.imageUrl !== current.imageUrl) {
      await deleteMedia(current.imageUrl);
    }

    const item = await GalleryItem.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    await logAdminAction(req, 'UPDATE_GALLERY_ITEM', 'GalleryItem', item._id);

    res.status(200).json({ success: true, message: 'Gallery item updated.', item });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/admin/gallery/:id
export const deleteGalleryItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    const item = await GalleryItem.findByIdAndDelete(id);

    if (!item) {
      return res.status(404).json({ success: false, message: 'Gallery item not found.' });
    }

    // Delete image from Cloudinary / disk
    if (item.imageUrl) {
      await deleteMedia(item.imageUrl);
    }

    await logAdminAction(req, 'DELETE_GALLERY_ITEM', 'GalleryItem', id, { title: item.title, imageUrl: item.imageUrl });

    res.status(200).json({ success: true, message: 'Gallery item deleted.' });
  } catch (error) {
    next(error);
  }
};

