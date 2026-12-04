import { NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';

function safePath(value: string | null) {
  return value && value.startsWith('/') && !value.startsWith('//') ? value : '/';
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  if (code) await createClient().auth.exchangeCodeForSession(code);
  return NextResponse.redirect(new URL(safePath(url.searchParams.get('next')), url.origin));
}
