import Link from "next/link"

export default function PaymentSuccessPage() {
  return (
    <div style={{ background: '#09090f', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Inter', sans-serif" }}>
      <div className="card-glass" style={{ textAlign: 'center', padding: '60px 48px', maxWidth: 460 }}>
        <div style={{ fontSize: 64, marginBottom: 20 }}>🎉</div>
        <h1 className="font-display grad-text-white" style={{ fontSize: 32, fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 10 }}>
          Payment Successful!
        </h1>
        <p style={{ color: '#64748b', fontSize: 15, lineHeight: 1.7, marginBottom: 32 }}>
          Thank you for your purchase. Your ticket has been confirmed.
        </p>
        <Link href="/my-tickets">
          <button className="btn btn-primary" style={{ width: '100%', padding: '14px', fontSize: 15 }}>
            View My Tickets →
          </button>
        </Link>
        <Link href="/events">
          <button className="btn btn-secondary" style={{ width: '100%', padding: '13px', fontSize: 14, marginTop: 12 }}>
            Browse More Events
          </button>
        </Link>
      </div>
    </div>
  )
}
