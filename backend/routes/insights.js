import { Router } from 'express'
import { TopicSuggestion } from '../models/TopicSuggestion.js'

const router = Router()

router.post('/suggest', async (req, res, next) => {
  try {
    const { topic, service, email, context } = req.body
    if (!topic || !service) {
      return res.status(400).json({ message: 'Topic and service area are required.' })
    }

    const doc = await TopicSuggestion.create({
      topic,
      service,
      email: email || '',
      context: context || '',
    })

    return res.status(201).json({
      message: 'Topic suggestion saved',
      id: doc._id,
    })
  } catch (err) {
    return next(err)
  }
})

export default router