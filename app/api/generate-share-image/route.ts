import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get('title') || 'SpendMirror Progress';
  const description = searchParams.get('description') || 'Building better financial habits';

  // This is a simplified implementation
  // In a real app, you'd use a service like Puppeteer, Canvas API, or a dedicated image generation service
  
  const svg = `
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:hsl(220, 80%, 50%);stop-opacity:1" />
          <stop offset="100%" style="stop-color:hsl(180, 70%, 50%);stop-opacity:1" />
        </linearGradient>
      </defs>
      
      <rect width="1200" height="630" fill="url(#bg)"/>
      
      <text x="60" y="120" font-family="Arial, sans-serif" font-size="48" font-weight="bold" fill="white">
        SpendMirror 2.0
      </text>
      
      <text x="60" y="180" font-family="Arial, sans-serif" font-size="24" fill="rgba(255,255,255,0.9)">
        ${title}
      </text>
      
      <text x="60" y="240" font-family="Arial, sans-serif" font-size="20" fill="rgba(255,255,255,0.8)">
        ${description}
      </text>
      
      <circle cx="1000" cy="400" r="150" fill="rgba(255,255,255,0.1)"/>
      <circle cx="950" cy="350" r="100" fill="rgba(255,255,255,0.1)"/>
      <circle cx="1050" cy="450" r="80" fill="rgba(255,255,255,0.1)"/>
    </svg>
  `;

  return new NextResponse(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
