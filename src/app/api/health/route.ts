import { NextResponse } from 'next/server';
import { createClient } from '../../../lib/supabase/server';

export const dynamic = 'force-dynamic';

// Returns 200 ok:false (not 500) when Supabase is unreachable so the
// keepalive job can distinguish app-alive from Supabase-paused without paging,
// and so a paused Supabase free tier never marks the Vercel deployment broken.

export async function GET() {
  const noStore = { 'Cache-Control': 'no-store' };

  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return NextResponse.json({ ok: false }, { headers: noStore });
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.from('trails').select('id').limit(1);
    if (error) {
      return NextResponse.json({ ok: false }, { headers: noStore });
    }
    return NextResponse.json({ ok: true }, { headers: noStore });
  } catch {
    return NextResponse.json({ ok: false }, { headers: noStore });
  }
}
