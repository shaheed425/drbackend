import DoctorProfile from '../models/DoctorProfile.js';
import { logAdminAction } from '../middleware/audit.js';
import { deleteMedia } from '../config/cloudinary.js';

// GET /api/admin/profile
export const getAdminProfile = async (req, res, next) => {
  try {
    let profile = await DoctorProfile.findOne();
    if (!profile) {
      profile = await DoctorProfile.create({});
    }
    res.status(200).json({ success: true, profile });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/admin/profile
export const updateAdminProfile = async (req, res, next) => {
  try {
    let profile = await DoctorProfile.findOne();
    if (!profile) {
      profile = new DoctorProfile(req.body);
    } else {
      // Clean up old photo if updated
      if (req.body.photoUrl && profile.photoUrl && req.body.photoUrl !== profile.photoUrl) {
        await deleteMedia(profile.photoUrl);
      }
      Object.assign(profile, req.body);
    }

    await profile.save();
    await logAdminAction(req, 'UPDATE_PROFILE', 'DoctorProfile', profile._id);

    res.status(200).json({ success: true, message: 'Doctor profile updated successfully.', profile });
  } catch (error) {
    next(error);
  }
};

