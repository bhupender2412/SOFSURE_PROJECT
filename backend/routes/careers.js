import { Router } from 'express'
import { resumeUpload } from '../middleware/upload.js'
import { Application } from '../models/Application.js'

const router = Router()

router.post('/apply', resumeUpload.single('resume'), async (req, res, next) => {
  try {
    const { role, name, email, phone, portfolio, note } = req.body

    if (!role || !name || !email) {
      return res.status(400).json({ message: 'Role, name, and email are required.' })
    }

    const doc = await Application.create({
      role,
      name,
      email,
      phone: phone || '',
      portfolio: portfolio || '',
      note: note || '',
      resumeFile: req.file
        ? {
            originalName: req.file.originalname,
            storedName: req.file.filename,
            path: req.file.path,
            size: req.file.size,
          }
        : undefined,
    })

    return res.status(201).json({
      message: 'Application submitted successfully',
      id: doc._id,
    })
  } catch (err) {
    return next(err)
  }
})

router.get('/applications', async (_req, res, next) => {
  try {
    const items = await Application.find().sort({ createdAt: -1 }).limit(100)
    return res.json({ count: items.length, applications: items })
  } catch (err) {
    return next(err)
  }
})

export default router