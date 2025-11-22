import express from 'express';
import multer from 'multer';
import path from 'path';


const router = express.Router();
const uploadDir = process.env.UPLOAD_DIR || 'uploads';
const storage = multer.diskStorage({
destination: (req, file, cb) => cb(null, uploadDir),
filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });


router.post('/upload', upload.single('photo'), (req, res)=>{
if(!req.file) return res.status(400).json({message:'No file'});
res.json({ url: `/uploads/${req.file.filename}` });
});


export default router;