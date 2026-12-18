import Service from '../models/Service.js';
import { createSlug } from '../utils/slugify.js';
import { logAdminAction } from '../middleware/audit.js';
import { deleteMedia } from '../config/cloudinary.js';

const sanitizeConditions = (items) => {
  if (!Array.isArray(items)) return [];
  return items
    .map((item) => {
      if (typeof item === 'string') {
        return item.trim();
      }
      if (item && typeof item === 'object') {
        const name = String(item.name || item.title || '').trim();
        const description = String(item.description || item.writeUp || '').trim();
        const rawImages = [
          ...(Array.isArray(item.images) ? item.images : []),
          item.imageUrl || item.image || '',
        ]
          .map((u) => String(u || '').trim())
          .filter(Boolean);
        const images = [...new Set(rawImages)];
        const rawYoutube = Array.isArray(item.youtubeUrls) ? item.youtubeUrls : [];
        const youtubeUrls = [...new Set(rawYoutube.map((u) => String(u || '').trim()).filter(Boolean))];
        const rawSubItems = Array.isArray(item.subItems) ? item.subItems : [];
        const subItems = rawSubItems
          .map((sub) => {
            if (!sub || typeof sub !== 'object') return null;
            const heading = String(sub.heading || sub.question || sub.title || '').trim();
            const content = String(sub.content || sub.answer || sub.body || '').trim();
            const imageUrl = String(sub.imageUrl || sub.image || '').trim();
            if (!heading && !content && !imageUrl) return null;
            return {
              ...(heading ? { heading } : {}),
              ...(content ? { content } : {}),
              ...(imageUrl ? { imageUrl } : {}),
            };
          })
          .filter(Boolean);

        if (!name) return '';
        if (description || images.length > 0 || youtubeUrls.length > 0 || subItems.length > 0) {
          return {
            name,
            ...(description ? { description } : {}),
            ...(images.length > 0 ? { images, imageUrl: images[0] } : {}),
            ...(youtubeUrls.length > 0 ? { youtubeUrls } : {}),
            ...(subItems.length > 0 ? { subItems } : {}),
          };
        }
        return name;
      }
      return '';
    })
    .filter(Boolean);
};

// GET /api/admin/services
export const getAllServices = async (req, res, next) => {
  try {
    const services = await Service.find().sort({ order: 1, createdAt: -1 });
    res.status(200).json({ success: true, count: services.length, services });
  } catch (error) {
    next(error);
  }
};

// POST /api/admin/services
export const createService = async (req, res, next) => {
  try {
    const {
      title,
      category,
      shortDescription,
      overview,
      conditionsTreated,
      conditionsWriteUp,
      treatmentApproaches,
      patientGuide,
      faqs,
      icon,
      imageUrl,
      order,
      isActive,
    } = req.body;

    if (!title || !shortDescription || !overview) {
      return res.status(400).json({
        success: false,
        message: 'Title, short description, and clinical overview are required.',
      });
    }

    let slug = createSlug(title);
    // Ensure slug uniqueness
    const existing = await Service.findOne({ slug });
    if (existing) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    const service = await Service.create({
      title,
      slug,
      category: category || 'Orthopaedics',
      shortDescription,
      overview,
      conditionsTreated: sanitizeConditions(conditionsTreated),
      conditionsWriteUp: typeof conditionsWriteUp === 'string' ? conditionsWriteUp.trim() : '',
      treatmentApproaches: Array.isArray(treatmentApproaches) ? treatmentApproaches : [],
      patientGuide: patientGuide || '',
      faqs: Array.isArray(faqs) ? faqs : [],
      icon: icon || 'Activity',
      imageUrl: imageUrl || '',
      order: order !== undefined ? Number(order) : 0,
      isActive: isActive !== undefined ? Boolean(isActive) : true,
    });

    await logAdminAction(req, 'CREATE_SERVICE', 'Service', service._id, { title: service.title });

    res.status(201).json({ success: true, message: 'Service created successfully.', service });
  } catch (error) {
    next(error);
  }
};

// PUT /api/admin/services/:id
export const updateService = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };
    const current = await Service.findById(id);

    if (!current) {
      return res.status(404).json({ success: false, message: 'Service not found.' });
    }

    if (updateData.title && current.title !== updateData.title) {
      let newSlug = createSlug(updateData.title);
      const existing = await Service.findOne({ slug: newSlug, _id: { $ne: id } });
      if (existing) {
        newSlug = `${newSlug}-${Date.now().toString().slice(-4)}`;
      }
      updateData.slug = newSlug;

      // Preserve the existing static service image when slug changes and no custom imageUrl was set
      if (!current.imageUrl && !updateData.imageUrl) {
        updateData.imageUrl = `/services/${current.slug}.webp`;
      }
    }

    if (updateData.conditionsTreated !== undefined) {
      updateData.conditionsTreated = sanitizeConditions(updateData.conditionsTreated);
    }

    if (updateData.conditionsWriteUp !== undefined) {
      updateData.conditionsWriteUp =
        typeof updateData.conditionsWriteUp === 'string' ? updateData.conditionsWriteUp.trim() : '';
    }

    // Clean up old image if updated
    if (updateData.imageUrl && current.imageUrl && updateData.imageUrl !== current.imageUrl) {
      await deleteMedia(current.imageUrl);
    }

    const service = await Service.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    await logAdminAction(req, 'UPDATE_SERVICE', 'Service', service._id, { title: service.title });

    res.status(200).json({ success: true, message: 'Service updated successfully.', service });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/admin/services/:id
export const deleteService = async (req, res, next) => {
  try {
    const { id } = req.params;
    const service = await Service.findByIdAndDelete(id);

    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found.' });
    }

    if (service.imageUrl) {
      await deleteMedia(service.imageUrl);
    }

    await logAdminAction(req, 'DELETE_SERVICE', 'Service', id, { title: service.title });

    res.status(200).json({ success: true, message: 'Service deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

