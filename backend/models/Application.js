import mongoose from 'mongoose'

const applicationSchema = new mongoose.Schema(
  {
    role: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, trim: true, default: '' },
    portfolio: { type: String, trim: true, default: '' },
    note: { type: String, trim: true, default: '' },
    resumeFile: {
      originalName: { type: String, default: '' },
      storedName: { type: String, default: '' },
      path: { type: String, default: '' },
      size: { type: Number, default: 0 },
    },
    status: {
      type: String,
      enum: ['received', 'shortlisted', 'rejected'],
      default: 'received',
    },
  },
  { timestamps: true },
)

export const Application = mongoose.model('Application', applicationSchema)