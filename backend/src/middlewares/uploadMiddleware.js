import multer from 'multer';

import AppError from '../utils/appError.js';
import {HTTP_STATUS} from '../utils/httpCodes.js';

const storage = multer.diskStorage({
    destination: (req, _file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const safeName = file.originalname.replace(/\s+/g, '-').toLowerCase();
        cb(null, `${Date.now()}-${safeName}`);
    }
});

const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        return cb(new AppError('Only image uploads are allowed', HTTP_STATUS.BAD_REQUEST));
    }
    return cb(null, true);
};

const upload = multer({
    storage,
    fileFilter,
    limits: {fileSize: 5 * 1024 * 1024} // 5MB limit
});

export default upload;