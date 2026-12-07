// backend/models/ContactInquiry.js
import mongoose from 'mongoose'

const contactInquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    organization: { type: String, required: true, trim: true },
    service: { type: String, required: true, trim: true },
    subcategory: { type: String, trim: true, default: '' },
    summary: { type: String, required: true, trim: true },
    timeline: { type: String, trim: true, default: '' },
    status: {
      type: String,
      enum: ['new', 'in_review', 'resolved'],
      default: 'new',
    },
  },
  { timestamps: true },
)

export const ContactInquiry = mongoose.model('ContactInquiry', contactInquirySchema)