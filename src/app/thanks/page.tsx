export default function ThanksPage() {
  return (
    <main className="min-h-screen bg-[#f0ebf8] flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-lg shadow-sm border-t-[10px] border-[#673ab7] p-8 text-center space-y-4">
        <h1 className="text-3xl font-normal text-gray-900">DGTLmart Interview - Onsite</h1>
        <p className="text-sm text-gray-700">Your response has been recorded successfully.</p>
        <div className="pt-4">
          <a href="/" className="text-sm text-[#673ab7] hover:underline font-medium">
            Submit another response
          </a>
        </div>
      </div>
    </main>
  );
}