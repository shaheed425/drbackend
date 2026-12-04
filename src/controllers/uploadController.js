import { uploadMedia, deleteMedia } from '../config/cloudinary.js';
import { logAdminAction } from '../middleware/audit.js';

// POST /api/admin/uploads
export const uploadFile = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded.',
      });
    }

    const folder = req.body.folder || 'stride';
    const result = await uploadMedia(req.file.path, folder);

    await logAdminAction(req, 'UPLOAD_FILE', 'Media', result.public_id, {
      filename: req.file.originalname,
      url: result.url,
    });

    res.status(200).json({
      success: true,
      message: 'File uploaded successfully.',
      url: result.url,
      publicId: result.public_id,
      originalName: req.file.originalname,
      size: req.file.size,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/admin/uploads
export const deleteFile = async (req, res, next) => {
  try {
    const { publicId, url } = req.body;
    const target = publicId || url;
    if (!target) {
      return res.status(400).json({ success: false, message: 'Public ID or image URL is required.' });
    }

    const success = await deleteMedia(target);
    await logAdminAction(req, 'DELETE_FILE', 'Media', target);

    res.status(200).json({ success, message: 'File removed from storage.' });
  } catch (error) {
    next(error);
  }
};

