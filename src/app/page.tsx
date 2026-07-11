import { Metadata } from 'next';
import InterviewForm from '../components/InterviewForm';


export const metadata: Metadata = {
  title: 'DGTLmart Interview - Onsite Registration Form',
  description: 'Provide your details for the onsite technical round at DGTLmart. Fields include Name, Email, Phone, Experience, and Technical Expertise.',
  keywords: ['DGTLmart interview', 'SEO job application form', 'MERN developer interview form', 'Digital Marketing interview'],
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f0ebf8] py-8 px-4">
      <InterviewForm />
    </main>
  );
}