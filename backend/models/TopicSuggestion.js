import mongoose from 'mongoose'

const topicSuggestionSchema = new mongoose.Schema(
  {
    topic: { type: String, required: true, trim: true },
    service: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true, default: '' },
    context: { type: String, trim: true, default: '' },
  },
  { timestamps: true },
)

export const TopicSuggestion = mongoose.model('TopicSuggestion', topicSuggestionSchema)