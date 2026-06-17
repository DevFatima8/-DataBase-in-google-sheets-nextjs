import DataEntryForm from '@/components/DataEntryForm';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 py-10">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-blue-800">MERN Stack - Google Sheets App</h1>
        <p className="text-gray-600 mt-2">Next.js Frontend | Node.js Backend</p>
      </div>
      
      {/* Form Component Yahan Show Hoga */}
      <DataEntryForm />
    </main>
  );
}