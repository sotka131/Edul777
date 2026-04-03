import { NextRequest, NextResponse } from 'next/server';
import { mapCarRow } from '@/src/lib/supabase/mappers';
import { isSupabaseConfigured } from '@/src/lib/supabase/env';
import { createSupabaseServerClient } from '@/src/lib/supabase/server';

export async function GET(request: NextRequest) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: 'Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.' },
      { status: 503 }
    );
  }

  const searchParams = request.nextUrl.searchParams;
  const id = searchParams.get('id');
  const supabase = await createSupabaseServerClient();

  if (id) {
    const parsedId = Number(id);

    if (!Number.isInteger(parsedId)) {
      return NextResponse.json({ error: 'Invalid car id' }, { status: 400 });
    }

    const { data, error } = await supabase
      .from('cars')
      .select('*')
      .eq('id', parsedId)
      .maybeSingle();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    if (data) {
      return NextResponse.json(mapCarRow(data));
    }

    return NextResponse.json({ error: 'Car not found' }, { status: 404 });
  }

  const { data, error } = await supabase.from('cars').select('*').order('id');

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json((data ?? []).map(mapCarRow));
}
