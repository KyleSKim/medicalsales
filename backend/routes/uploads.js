import { Router } from 'express';
import multer from 'multer';
import AWS from 'aws-sdk';

const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 3 * 1024 * 1024 } });

const s3 = new AWS.S3({
  accessKeyId: process.env.S3_ACCESS_KEY,
  secretAccessKey: process.env.S3_SECRET_KEY,
  region: process.env.S3_REGION || 'ap-northeast-2',
});

router.post('/image', upload.single('file'), async (req,res)=>{
  if (!req.file) return res.status(400).json({ error: 'file required' });
  try {
    const params = {
      Bucket: process.env.S3_BUCKET,
      Key: `uploads/${Date.now()}_${req.file.originalname}`,
      Body: req.file.buffer,
      ContentType: req.file.mimetype,
      ACL: 'private'
    };
    const out = await s3.upload(params).promise();
    res.json({ ok: true, url: out.Location });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

export default router;
