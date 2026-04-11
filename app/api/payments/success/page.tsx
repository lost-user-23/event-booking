import Link from "next/link";

export default function SuccessPage() {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="text-center">
                <h1 className="text-3xl font-bold text-gray-800 mb-4">Payment Successful!</h1>
                <p className="text-gray-600 mb-6">Thank you for your purchase.</p>
                <Link href="/my-tickets" className="text-indigo-600 hover:text-indigo-800 font-medium">
                    View My Tickets
                </Link>
            </div>
        </div>
    )
}