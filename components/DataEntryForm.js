'use client'; // Yeh line zaroori hai kyunke hum state aur click events use kar rahe hain

import { useState, useRef } from 'react';
import axios from 'axios';
import { useReactToPrint } from 'react-to-print';

export default function DataEntryForm() {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
    const [loading, setLoading] = useState(false);
    const componentRef = useRef();

    // Form submit handler
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            // Backend URL (Node.js server)
            const response = await axios.post('http://localhost:5000/add-data', formData);
            alert("Data saved to Google Sheets!");
            console.log(response.data);
        } catch (err) {
            alert("Error saving data");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    // Print/PDF handler
    const handlePrint = useReactToPrint({
        content: () => componentRef.current,
        documentTitle: 'User_Data_Entry',
    });

    return (
        <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg border border-gray-200">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Data Entry Form</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium">Full Name</label>
                    <input 
                        type="text" 
                        required
                        className="w-full p-2 border rounded text-black"
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium">Email Address</label>
                    <input 
                        type="email" 
                        required
                        className="w-full p-2 border rounded text-black"
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium">Phone Number</label>
                    <input 
                        type="text" 
                        required
                        className="w-full p-2 border rounded text-black"
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                </div>

                <div className="flex gap-4">
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
                    >
                        {loading ? 'Saving...' : 'Save to Google Sheets'}
                    </button>

                    <button 
                        type="button"
                        onClick={handlePrint}
                        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                    >
                        Download PDF
                    </button>
                </div>
            </form>

            {/* Hidden Area: Yeh sirf PDF mein dikhega */}
            <div style={{ display: 'none' }}>
                <div ref={componentRef} className="p-20">
                    <h1 className="text-3xl font-bold mb-10 border-b pb-4">Official Data Report</h1>
                    <table className="w-full border-collapse border border-gray-300">
                        <tbody>
                            <tr>
                                <td className="border p-4 font-bold">Name</td>
                                <td className="border p-4">{formData.name}</td>
                            </tr>
                            <tr>
                                <td className="border p-4 font-bold">Email</td>
                                <td className="border p-4">{formData.email}</td>
                            </tr>
                            <tr>
                                <td className="border p-4 font-bold">Phone</td>
                                <td className="border p-4">{formData.phone}</td>
                            </tr>
                        </tbody>
                    </table>
                    <p className="mt-10 text-sm italic text-gray-500 text-center">Generated from Next.js & Node.js System</p>
                </div>
            </div>
        </div>
    );
}