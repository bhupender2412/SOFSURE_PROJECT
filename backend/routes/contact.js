// backend/routes/contact.js
import { Router } from 'express'
import { ContactInquiry } from '../models/ContactInquiry.js'

const router = Router()

router.post('/', async (req, res, next) => {
  try {
    const { name, email, organization, service, subcategory, summary, timeline } = req.body

    if (!name || !email || !organization || !service || !summary) {
      return res.status(400).json({
        message: 'Name, email, organization, service, and project summary are required.',
      })
    }

    const doc = await ContactInquiry.create({
      name,
      email,
      organization,
      service,
      subcategory: subcategory || '',
      summary,
      timeline: timeline || '',
    })

    return res.status(201).json({
      message: 'Inquiry received successfully',
      id: doc._id,
    })
  } catch (err) {
    return next(err)
  }
})

router.get('/', async (_req, res, next) => {
  try {
    const inquiries = await ContactInquiry.find().sort({ createdAt: -1 }).limit(100)
    return res.json({ count: inquiries.length, inquiries })
  } catch (err) {
    return next(err)
  }
})

export default router