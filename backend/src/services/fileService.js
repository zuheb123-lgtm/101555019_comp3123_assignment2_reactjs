const fs = require('fs');
const path = require('path');
const logger = require('../utils/logger');
const { UPLOAD_DIR } = require('../config/uploads');

// our saved files always look like 32 hex chars + .jpg/.png/.webp
const SAFE_NAME = /^[a-f0-9]{32}\.(jpg|png|webp)$/;
const STORED_PATH = /^\/uploads\/([a-f0-9]{32}\.(?:jpg|png|webp))$/;

// what we store in the db for a saved file
function toPicturePath(filename) {
  return `/uploads/${filename}`;
}

// deletes one file from uploads/ but only if the name is one of ours
// and the full path really stays inside the uploads folder (no ../ tricks)
async function deleteUploadedFile(filename) {
  if (!filename || !SAFE_NAME.test(filename)) {
    logger.warn('Skipped deleting file with a bad name');
    return;
  }

  const fullPath = path.resolve(UPLOAD_DIR, filename);
  if (path.dirname(fullPath) !== path.resolve(UPLOAD_DIR)) {
    logger.warn('Skipped deleting file outside uploads folder');
    return;
  }

  try {
    await fs.promises.unlink(fullPath);
    logger.info('Deleted uploaded file', { file: filename });
  } catch (err) {
    // already gone is fine, anything else just gets logged (dont break the request)
    if (err.code !== 'ENOENT') {
      logger.error('Could not delete uploaded file', { file: filename, error: err.message });
    }
  }
}

// same thing but takes the db value like /uploads/<file>
async function deletePictureByPath(picturePath) {
  if (!picturePath) return;
  const match = STORED_PATH.exec(picturePath);
  if (!match) {
    logger.warn('Skipped deleting picture with a bad stored path');
    return;
  }
  await deleteUploadedFile(match[1]);
}

module.exports = {
  toPicturePath,
  deleteUploadedFile,
  deletePictureByPath
};
