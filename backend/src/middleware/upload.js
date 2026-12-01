const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const multer = require('multer');
const AppError = require('../utils/AppError');

// pics get saved in backend/uploads
const UPLOAD_DIR = path.join(__dirname, '..', '..', 'uploads');
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2 MB

// allowed types -> which extensions are ok for each one
const ALLOWED_TYPES = {
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/png': ['.png'],
  'image/webp': ['.webp']
};

// extension we save with, picked from the mimetype (not from the user's file name)
const SAVE_EXT = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp'
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  // random name so we never use the original file name
  filename: (req, file, cb) => {
    const name = crypto.randomBytes(16).toString('hex') + SAVE_EXT[file.mimetype];
    cb(null, name);
  }
});

// both the mimetype and the extension have to match
const fileFilter = (req, file, cb) => {
  const allowedExts = ALLOWED_TYPES[file.mimetype];
  const ext = path.extname(file.originalname || '').toLowerCase();

  if (!allowedExts || !allowedExts.includes(ext)) {
    return cb(new AppError(400, 'Validation failed', [
      { field: 'profile_picture', message: 'Profile picture must be a JPEG, PNG or WEBP image' }
    ]));
  }

  cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE,
    files: 1,
    fields: 20,
    fieldSize: 10 * 1024 // text fields are small, same idea as the 10kb json limit
  }
});

// one optional file called profile_picture
const uploadProfilePicture = upload.single('profile_picture');

module.exports = {
  UPLOAD_DIR,
  MAX_FILE_SIZE,
  uploadProfilePicture
};
