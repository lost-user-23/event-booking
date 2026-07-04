"use client"
import { useState } from "react"
import { useEffect } from "react"
import { Calendar, MapPin, Tag, Users } from "lucide-react"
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
export default function EventDetailPage({ params }: { params: { id: string } }) {
    const { id } = params;



    const [event, setEvent] = useState<Event | null>(null)
    const [loading, setLoading] = useState(true)
    const [rsvpLoading, setRsvpLoading] = useState(false)
    const [rsvpDone, setRsvpDone] = useState(false)
    const spotsLeft = event ? event.capacity - (event.rsvpCount || 0) : 0

    useEffect(() => {
        async function fetchEvent() {
            const res = await fetch(`/api/events/${id}`)
            const data = await res.json()
            setEvent(data);
            setLoading(false);
        }
        fetchEvent();

    }, [id])

    async function handleRSVP() {
        setRsvpLoading(true);

        if (event.price > 0) {
            // Paid event - redirect to 
            const res = await fetch("/api/payments/create-checkouts", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ eventId: event._id }),
            });
            const data = await res.json();
            if (data.url) window.location.href = data.url; // redirect to payment page


        } else {
            const res = await fetch(`/api/rsvp`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ eventId: event._id })
            });
            if (res.ok) setRsvpDone(true);
            setRsvpLoading(false); // add this
        }
    }

    if (loading) return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
    )
    if (!event) return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="text-red-500">Event not found</div>
        </div>
    )
    return (
        <div className="max-w-md bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
            {/* Link wrapper for the clickable area of the card */}
            <div className="block p-6">

                {/* Header Section */}
                <div className="flex justify-between items-start mb-4">
                    <h2 className="text-xl font-bold text-gray-900 leading-tight">
                        {event.title}
                    </h2>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                        <Tag size={12} className="mr-1" />
                        {event.category}
                    </span>
                </div>

                {/* Info Grid */}
                <div className="space-y-2 mb-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                        <Calendar size={16} className="text-gray-400" />
                        <span>{new Date(event.date).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric"
                        })}
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        <MapPin size={16} className="text-gray-400" />
                        <span>{event.location}</span>
                    </div>
                    <div className="font-semibold text-indigo-600">
                        {event.price === 0 ? "Free" : `₹${event.price}`}
                    </div>
                </div>

                {/* Description Snippet */}
                <p className="text-gray-500 text-sm line-clamp-2 mb-4">
                    {event.description}
                </p>

                {/* Capacity Indicator */}
                <div className="flex items-center gap-2 text-sm mb-6">
                    <Users size={16} className={spotsLeft < 5 ? "text-red-500" : "text-gray-400"} />
                    <span className={spotsLeft < 5 ? "text-red-600 font-medium" : "text-gray-600"}>
                        {spotsLeft} spots left <span className="text-gray-400 text-xs">(Total: {event.capacity})</span>
                    </span>
                </div>
            </div>

            {/* Action Footer (Outside the Link to avoid nested button issues) */}
            <div className="px-6 pb-6">
               <button onClick={handleRSVP}
    disabled={rsvpDone || spotsLeft === 0 || rsvpLoading}
    className={`w-full py-3 rounded-xl font-semibold transition-all flex justify-center items-center gap-2
    ${rsvpDone
        ? "bg-green-100 text-green-700 cursor-not-allowed"
        : "bg-indigo-600 text-white hover:bg-indigo-700 active:scale-[0.98]"
    } 
    ${spotsLeft === 0 && !rsvpDone ? "bg-gray-200 text-gray-500 cursor-not-allowed" : ""}
  `}
>
    {rsvpLoading ? "Processing..." : rsvpDone ? "Successfully RSVP'd" : spotsLeft === 0 ? "Event Full" : "Reserve My Spot"}
</button>
                
            </div>
        </div>
    );
}
