import React from 'react'
import Adminheader from '../components/Adminheader'
import Adminsidebar from '../components/Adminsidebar'

function Paymentview() {
    return (
        <>
            <Adminheader />
            <div className="min-h-screen bg-gray-100 flex">
                <div className="w-64">
                    <Adminsidebar />
                </div>
                <div className="flex-1 flex flex-col">
                    <div className="p-6">
                        <h2 className="text-3xl font-bold mb-4 text-black text-center">Payments</h2>
                        <div className="overflow-x-auto">
                        <table className="min-w-full bg-white shadow-xl rounded-xl overflow-hidden">
                            <thead>
                            <tr className="bg-gradient-to-r  text-white " style={{
                                    backgroundImage: "url('https://i.redd.it/lkykgdpsdtu41.jpg')",
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                }}>
                                <th className="px-6 py-3 text-left text-xs font-semibold uppercase">User</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold uppercase">Event</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold uppercase">Booking ID</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold uppercase">Payment ID</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold uppercase">Amount</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold uppercase">Method</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold uppercase">Event Date</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold uppercase">Location</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold uppercase">Add-ons</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold uppercase">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold uppercase">Action</th>
                            </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-200">

                            <tr className="hover:bg-gray-50 transition-all duration-300">
                                <td className="px-6 py-4 font-medium text-gray-900">Sayand</td>
                                <td className="px-6 py-4 text-gray-700">Theyyam Custom Event</td>
                                <td className="px-6 py-4 text-gray-700">BK27389</td>
                                <td className="px-6 py-4 text-gray-700">PAY9927384</td>
                                <td className="px-6 py-4 text-gray-800 font-semibold">₹6500</td>
                                <td className="px-6 py-4 text-gray-700">UPI</td>
                                <td className="px-6 py-4 text-gray-700">12 Jan 2026</td>
                                <td className="px-6 py-4 text-gray-700">Kannur</td>
                                <td className="px-6 py-4 text-gray-700">Drummers, Stage Decor</td>

                                <td className="px-6 py-4">
                                <span className="px-3 py-1 text-xs font-semibold text-green-700 bg-green-100 rounded-full">
                                    Completed
                                </span>
                                </td>

                                <td className="px-6 py-4">
                                <button className="px-4 py-1 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md transition">View
                                </button>
                                </td>
                            </tr>

                            </tbody>
                        </table>
                        </div>


                    </div>
                </div>
            </div>
        </>
    )
}

export default Paymentview
