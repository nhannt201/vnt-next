import { NextResponse } from 'next/server';

export function GET() {
  const robotsTxt = `User-agent: *
Disallow: /admin/
Disallow: /admin/*`;

  return new NextResponse(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain',
    },
  });
}
