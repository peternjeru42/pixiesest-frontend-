import { NextRequest, NextResponse } from 'next/server';
import { trustedGeoHeaders } from '@/lib/regional-pricing';

export const dynamic = 'force-dynamic';

const ALLOWED_ACTIONS = new Set(['plans', 'checkout']);

async function proxy(request: NextRequest, action: string) {
  if (!ALLOWED_ACTIONS.has(action)) {
    return NextResponse.json({ detail: 'Not found.' }, { status: 404 });
  }

  const country = request.headers.get('cf-ipcountry') ?? request.headers.get('x-vercel-ip-country') ?? '';
  const apiBase = (process.env.API_BASE_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8000/api/v1').replace(/\/$/, '');
  const authorization = request.headers.get('authorization');
  const body = request.method === 'POST' ? await request.text() : undefined;

  try {
    const upstream = await fetch(`${apiBase}/billing/${action}/`, {
      method: request.method,
      headers: {
        'Content-Type': 'application/json',
        ...(authorization ? { Authorization: authorization } : {}),
        ...trustedGeoHeaders(country.toUpperCase()),
      },
      body,
      cache: 'no-store',
    });
    const response = new NextResponse(await upstream.text(), {
      status: upstream.status,
      headers: { 'Content-Type': upstream.headers.get('content-type') ?? 'application/json' },
    });
    response.headers.set('Cache-Control', 'private, no-store, max-age=0');
    response.headers.set('Vary', 'CF-IPCountry, X-Vercel-IP-Country, Authorization');
    return response;
  } catch {
    return NextResponse.json({ detail: 'Billing is temporarily unavailable.' }, { status: 503 });
  }
}

export function GET(request: NextRequest, { params }: { params: { action: string } }) {
  return proxy(request, params.action);
}

export function POST(request: NextRequest, { params }: { params: { action: string } }) {
  return proxy(request, params.action);
}
