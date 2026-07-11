'use server';

import { connectDB } from '../lib/db';
import { Submission } from '../models/Submission';

export async function handleFormSubmit(formData: FormData) {
  await connectDB();

  const name = formData.get('name');
  const email = formData.get('email');
  const phone = formData.get('phone');
  const interviewDate = formData.get('interviewDate');
  const address = formData.get('address');
  const jobProfile = formData.get('jobProfile');
  const experience = formData.get('experience');
  const expertise = formData.get('expertise');
  const resumeFile = formData.get('resume') as File;

  
  const seoAnswers: Record<string, string> = {};
  for (let i = 1; i <= 28; i++) {
    const answer = formData.get(`q${i}`);
    if (answer) seoAnswers[`q${i}`] = answer as string;
  }

 
  if (!name || !email || !phone || !interviewDate || !address || !jobProfile || !experience || !expertise) {
    return { error: "Please fill all your primary details." };
  }


  if (Object.keys(seoAnswers).length < 28) {
    return { error: "Please attempt all 28 questions / assignment inputs." };
  }

  try {
    const resumeUrl = resumeFile?.name || "uploaded_resume.pdf";

    await Submission.create({ 
      name, email, phone, 
      interviewDate: new Date(interviewDate as string), 
      address, jobProfile, experience, expertise,
      resumeUrl,
      seoAnswers
    });

    return { success: true };
  } catch (error) {
    console.error(error);
    return { error: "Database storage failed. Please check network." };
  }
}