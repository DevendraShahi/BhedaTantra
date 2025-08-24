import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'bhedatantra - Ideas, debate, and accountability—together.'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#DC2626',
          backgroundImage: 'linear-gradient(45deg, #DC2626 0%, #B91C1C 100%)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
            marginBottom: '40px',
          }}
        >
          <div
            style={{
              width: '80px',
              height: '80px',
              backgroundColor: 'white',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '40px',
            }}
          >
            🐑
          </div>
          <div
            style={{
              fontSize: '60px',
              fontWeight: 'bold',
              color: 'white',
            }}
          >
            bhedatantra
          </div>
        </div>
        
        <div
          style={{
            fontSize: '36px',
            color: 'white',
            textAlign: 'center',
            maxWidth: '800px',
            lineHeight: 1.2,
          }}
        >
          Ideas, debate, and accountability—together.
        </div>
        
        <div
          style={{
            fontSize: '24px',
            color: 'rgba(255, 255, 255, 0.8)',
            textAlign: 'center',
            marginTop: '20px',
            maxWidth: '600px',
          }}
        >
          Nepal's platform for informed public discourse
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}