import { NextResponse } from 'next/server';

export function GET() {
  const robotsTxt = `User-agent: *
Disallow: /`;

  return new NextResponse(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain',
    },
  });
}
