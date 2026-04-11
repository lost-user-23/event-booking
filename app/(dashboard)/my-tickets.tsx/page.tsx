'use client';

import { useEffect, useState } from "react";

interface Ticket {
    _id: string;
    event: {
        _id: string;
        title: string;
        date: string;
        location: string;
    };
    status: string;
}

export default function MyTicketsPage() {
    const [tickets, setTickets] = useState<Ticket[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadTickets() {
            const res = await fetch("/api/tickets/my-tickets");
            const data = await res.json();
            setTickets(data.tickets || data);
            setLoading(false);
        }
        loadTickets();
    }, []);

    if (loading) return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
    );

    return (
        <div className="max-w-6xl mx-auto p-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">My Tickets</h1>

            {tickets.length === 0 ? (
                <div className="text-center py-20 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
                    <p className="text-gray-500 text-lg">You don't have any tickets yet.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {tickets.map((ticket) => (
                        <div key={ticket._id} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow">
                            <div className="p-6">
                                <h2 className="text-xl font-bold text-gray-900 mb-2">{ticket.event.title}</h2>
                                <p className="text-gray-600 mb-4">{ticket.event.location}</p>
                                <p className="text-gray-500 text-sm mb-4">
                                    {new Date(ticket.event.date).toLocaleDateString()}
                                </p>
                                <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 mb-4">
                                    <p className="text-indigo-600 text-sm">Status: {ticket.status}</p>
                                </div>
                                <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-medium transition-colors">
                                    View QR Code
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
