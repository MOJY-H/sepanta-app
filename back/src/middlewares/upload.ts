import multer from 'multer';
import { AppError } from '../utils/AppError.js';
import { messages } from '../config/labels.js';

const allowed = new Set(['image/jpeg', 'image/png']);

function imageUpload(maxBytes: number) {
  return multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: maxBytes, files: 6 },
    fileFilter: (_req, file, cb) => {
      if (allowed.has(file.mimetype)) cb(null, true);
      else cb(AppError.badRequest('INVALID_FILE_TYPE', messages.fileType));
    },
  });
}

export const avatarUpload = imageUpload(5 * 1024 * 1024).single('avatar');
export const tourImagesUpload = imageUpload(10 * 1024 * 1024).array('images', 6);
export const settingsImageUpload = imageUpload(10 * 1024 * 1024).single('image');
