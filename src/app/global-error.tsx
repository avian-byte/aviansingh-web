'use client';

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en-CA">
      <body style={{ fontFamily: 'Arial, sans-serif', background: '#FAF8F4', color: '#121211', padding: '4rem 1.5rem' }}>
        <h1>Something went wrong.</h1>
        <p>Please try again.</p>
        <button onClick={() => reset()} style={{ padding: '12px 20px', background: '#FF5A1F', border: 0, fontWeight: 800 }}>
          Try again
        </button>
      </body>
    </html>
  );
}
