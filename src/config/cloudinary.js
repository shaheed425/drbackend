import dotenv from 'dotenv';
dotenv.config();

import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsDir = path.resolve(__dirname, '../../uploads');

const isCloudinaryConfigured = Boolean(
  process.env.CLOUDINARY_CLOUD_NAME &&
  process.env.CLOUDINARY_API_KEY &&
  process.env.CLOUDINARY_API_SECRET
);

if (isCloudinaryConfigured) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
  console.log('[Cloudinary] Cloudinary configured with remote storage');
} else {
  console.log('[Storage] Cloudinary credentials not detected; using local disk storage fallback');
}

export const uploadMedia = async (filePath, folder = 'stride') => {
  if (isCloudinaryConfigured) {
    try {
      const result = await cloudinary.uploader.upload(filePath, {
        folder,
        resource_type: 'auto',
        quality: 'auto:good',
        fetch_format: 'auto',
      });
      // Remove local temp file
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
      return {
        url: result.secure_url,
        public_id: result.public_id,
      };
    } catch (err) {
      console.error('[Cloudinary] Upload failed, falling back to local file URL:', err.message);
    }
  }

  // Fallback to local server path
  const filename = path.basename(filePath);
  return {
    url: `/uploads/${filename}`,
    public_id: filename,
  };
};

export const extractCloudinaryPublicId = (urlOrId) => {
  if (!urlOrId || typeof urlOrId !== 'string') return null;
  // If it's a Cloudinary URL
  if (urlOrId.includes('cloudinary.com')) {
    const match = urlOrId.match(/\/upload\/(?:v\d+\/)?(.+?)(?:\.[^/.]+)?$/);
    if (match && match[1]) {
      return match[1];
    }
  }
  // If it's already a public_id (e.g. stride/blog/abc)
  if (!urlOrId.startsWith('http://') && !urlOrId.startsWith('https://') && !urlOrId.startsWith('/')) {
    return urlOrId.replace(/\.[^/.]+$/, '');
  }
  return null;
};

export const deleteMedia = async (urlOrPublicId) => {
  if (!urlOrPublicId) return false;

  const publicId = extractCloudinaryPublicId(urlOrPublicId);

  if (isCloudinaryConfigured && publicId) {
    try {
      const result = await cloudinary.uploader.destroy(publicId);
      console.log(`[Cloudinary] Deleted remote resource "${publicId}":`, result);
      return result.result === 'ok';
    } catch (err) {
      console.error(`[Cloudinary] Delete failed for "${publicId}":`, err.message);
    }
  }

  // Fallback local deletion if it's a local file in uploadsDir
  const filename = path.basename(urlOrPublicId);
  const localPath = path.resolve(uploadsDir, filename);
  if (fs.existsSync(localPath)) {
    try {
      fs.unlinkSync(localPath);
      console.log(`[Storage] Deleted local file: ${filename}`);
      return true;
    } catch (err) {
      console.error(`[Storage] Failed to delete local file ${filename}:`, err.message);
    }
  }

  return false;
};

export { cloudinary, isCloudinaryConfigured };

