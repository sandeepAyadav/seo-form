import mongoose, { Schema, model, models } from 'mongoose';

const SubmissionSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  interviewDate: { type: Date, required: true },
  address: { type: String, required: true },
  resumeUrl: { type: String, required: true },
  jobProfile: { type: String, required: true },
  experience: { type: String, required: true },
  expertise: { type: String, required: true },
  seoAnswers: { type: Map, of: String, required: true }, 
  submittedAt: { type: Date, default: Date.now }
});

export const Submission = models.Submission || model('Submission', SubmissionSchema);