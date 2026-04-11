"use client";
import { useEffect, useState } from "react"
import Link from "next/link";

interface Event {
    _id: string;
    title: string;
    description: string;
    capacity: number;
    category: string;
    date: string;
    location: string;
    price: number;
    rsvpCount?: number;
}

export default function DashboardPage(){
const [events, setEvents] = useState<Event[]>([]);
const [loading, setLoading] = useState(true);
const [deletingId, setDeletingId] = useState<string | null>(null)


useEffect(() =>{
    async function loadEvents(){
        const res = await fetch("/api/events?organizer=me");
        const data = await res.json();
        setEvents(data.events || data);
        setLoading(false);
    }
    loadEvents();
}, []);

async function handleDelete(id: string) {
  setDeletingId(id);
  await fetch(`/api/events/${id}`, {
    method: "DELETE",
  });
  setEvents(events.filter((e) => e._id !== id));
  setDeletingId(null);
}
if (loading) return (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
  </div>
);

return( 
<div className="max-w-6xl mx-auto p-6">
    <div className="flex justify-between items-center mb-8">
      <h1 className="text-3xl font-bold text-gray-800">My Events</h1>
      <Link 
        href="/events/create" 
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
      >
        + Create New Event
      </Link>
    </div>

    {events.length === 0 ? (
      <div className="text-center py-20 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
        <p className="text-gray-500 text-lg">You haven't created any events yet.</p>
      </div>
    ) : (
      <div className="overflow-x-auto bg-white shadow-md rounded-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Event</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">RSVPs</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {events.map((event) => (
              <tr key={event._id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-semibold text-gray-900">{event.title}</div>
                  <div className="text-sm text-gray-500">{event.location}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {new Date(event.date).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                    {event.category}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {event.rsvpCount || 0} / {event.capacity}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-3">
                  <Link 
                    href={`/events/${event._id}/edit`} 
                    className="text-indigo-600 hover:text-indigo-900"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(event._id)}
                    disabled={deletingId === event._id}
                    className={`text-red-600 hover:text-red-900 font-medium ${
                      deletingId === event._id ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                  >
                    {deletingId === event._id ? "Deleting..." : "Delete"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </div>
)
}
