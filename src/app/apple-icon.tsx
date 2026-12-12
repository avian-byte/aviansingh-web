import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#121211', color: '#FAF8F4', fontSize: 72, fontWeight: 900 }}>
        A<span style={{ color: '#FF5A1F' }}>/</span>S
      </div>
    ),
    size,
  );
}
