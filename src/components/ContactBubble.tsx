import { useState } from 'react';

export function ContactBubble() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 left-6 z-40 flex flex-col-reverse items-start gap-3">
      {/* Expanded panel */}
      {open && (
        <div
          className="rounded-2xl shadow-xl p-5 w-64"
          style={{
            background: 'var(--card)',
            border: '1px solid var(--border)',
            animation: 'slideUp 0.2s ease-out',
          }}
        >
          <h3 className="text-base mb-1" style={{ fontFamily: "'Noto Serif', serif" }}>
            Xin chào! 🍵
          </h3>
          <p className="text-xs mb-4 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
            Bạn cần tư vấn về trà? Chúng tôi sẵn lòng giúp bạn tìm được tách trà phù hợp.
          </p>
          <div className="space-y-2">
            <a
              href="mailto:hello@hakobutes.com"
              className="flex items-center gap-2.5 text-xs font-medium px-3 py-2.5 rounded-xl transition-colors"
              style={{ background: 'var(--secondary)', color: 'var(--foreground)' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              hello@hakobutes.com
            </a>
            <a
              href="tel:+6421234567"
              className="flex items-center gap-2.5 text-xs font-medium px-3 py-2.5 rounded-xl transition-colors"
              style={{ background: 'var(--secondary)', color: 'var(--foreground)' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.63A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
              </svg>
              0901 234 567
            </a>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--muted-foreground)' }}>
            Thứ Hai–Thứ Sáu, 9:00–17:00
          </p>
        </div>
      )}

      {/* Bubble button */}
      <button
        onClick={() => setOpen(!open)}
        className="w-13 h-13 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-105 active:scale-95"
        style={{
          width: 52,
          height: 52,
          background: 'var(--primary)',
          color: '#fff',
          boxShadow: '0 4px 20px rgba(74,124,89,0.4)',
        }}
        aria-label="Liên hệ với chúng tôi"
      >
        {open ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
          </svg>
        )}
      </button>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
