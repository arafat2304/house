import express from 'express';
import Progress from '../model/progress.js';
import multer from 'multer';
import path from 'path';


const router = express.Router();
const uploadDir = process.env.UPLOAD_DIR || 'uploads';
const storage = multer.diskStorage({
destination: (req, file, cb) => cb(null, uploadDir),
filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });


router.post('/', upload.array('photos', 6), async (req, res) => {
try{
const { title, description, status } = req.body;
const photos = (req.files || []).map(f=>`/uploads/${f.filename}`);
const p = new Progress({ title, description, status, photos });
await p.save();
res.json(p);
}catch(e){ res.status(500).json({message:e.message})}
});


router.get('/', async (req, res) => {
try{
const list = await Progress.find().sort({ date: -1 });
res.json(list);
}catch(e){ res.status(500).json({message:e.message})}
});


export default router;