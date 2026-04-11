import Link from "next/link";

export default function CancelPage() {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="text-center">
                <h1 className="text-3xl font-bold text-gray-800 mb-4">Payment Cancelled</h1>
                <p className="text-gray-600 mb-6">Your payment was cancelled.</p>
                <Link href="/events" className="text-indigo-600 hover:text-indigo-800 font-medium">
                    Back to Events
                </Link>
            </div>
        </div>
    )
}