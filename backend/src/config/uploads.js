const fs = require('fs');
const path = require('path');

// pics get saved in backend/uploads
const UPLOAD_DIR = path.join(__dirname, '..', '..', 'uploads');
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2 MB

module.exports = { UPLOAD_DIR, MAX_FILE_SIZE };
