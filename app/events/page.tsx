"use client"

import { useState, useEffect } from "react";
import Link from "next/link";
import {Search, Plus, Calendar, MapPin} from "lucide-react";
interface Event {
    _id: string;
    title: string;
    description: string;
    capacity: number;
    category: string;
    date: string;
    location: string;
    price: number;
}
export default function EventsPage(){





const [events, setEvents] = useState<Event[]>([]);
const [loading, setLoading] = useState(true);
const [search, setSearch] = useState("");
const [selectedCategory, setSelectedCategory] = useState("All");
const categories = ["All", "Music", "Sports", "Tech", "Food", "Art", "Other"];
useEffect(() =>{
    async function fetchEvents(){
        const res = await fetch("/api/events");
        const data = await res.json();
        setEvents(data.events || data);
        setLoading(false);
    }
    fetchEvents();
}, []);

const filtered = events.filter((e) => {
    const matchSearch = e.title.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCategory === "All" || e.category === selectedCategory;
    return matchSearch && matchCat;

});
if (loading) return (
    
        <div className="flex items-center justify-center min-h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
   
)

return (
<div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      
      {/* 1. Navigation Bar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="text-2xl font-bold tracking-tighter text-indigo-600">
          EVENTLY
        </div>
        <Link href="/events/create" className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-full font-medium transition-all">
          <Plus size={18} />
          Create Event
        </Link>
      </nav>

      {/* 2. Search & Category Filters */}
      <header className="max-w-7xl mx-auto px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="relative w-full md:w-1/3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search events..." 
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2 rounded-full border transition-colors whitespace-nowrap ${
                  selectedCategory === cat 
                  ? "bg-gray-900 text-white border-gray-900" 
                  : "bg-white text-gray-600 border-gray-200 hover:border-indigo-500"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* 3. Event Grid (Mapping over filtered results) */}
      <main className="max-w-7xl mx-auto px-8 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map(event => (
            <Link href={`/events/${event._id}`} key={event._id} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-shadow duration-300 cursor-pointer">
              {/* Image Placeholder */}
              <div className="h-48 bg-gray-200 overflow-hidden relative">
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-sm font-bold">
                  {event.price}
                </div>
              </div>

              <div className="p-6">
                <div className="text-indigo-600 font-semibold text-sm mb-2">{event.category}</div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-indigo-600 transition-colors">
                  {event.title}
                </h3>
                
                <div className="flex flex-col gap-2 text-gray-500 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    {new Date(event.date).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                    })}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} />
                    {event.location}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty State */}
        {filtered.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            No events found matching your search.
          </div>
        )}
      </main>
    </div>
)
}