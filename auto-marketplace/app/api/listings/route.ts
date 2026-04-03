import { NextRequest, NextResponse } from 'next/server';
import { isSupabaseConfigured } from '@/src/lib/supabase/env';
import { mapListingRow } from '@/src/lib/supabase/mappers';
import { createSupabaseServerClient } from '@/src/lib/supabase/server';

export async function GET(request: NextRequest) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: 'Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.' },
      { status: 503 }
    );
  }

  const searchParams = request.nextUrl.searchParams;
  const sellerId = searchParams.get('sellerId');
  const status = searchParams.get('status');
  const supabase = await createSupabaseServerClient();

  let query = supabase.from('listings').select('*');

  if (status) {
    query = query.eq('status', status);
  }

  if (sellerId) {
    query = query.eq('seller_id', sellerId);
  }

  const { data, error } = await query.order('id');

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const listings = (data ?? []).map(mapListingRow);

  return NextResponse.json({
    listings,
    total: listings.length,
    stats: {
      totalViews: listings.reduce((sum, listing) => sum + listing.views, 0),
      totalSaves: listings.reduce((sum, listing) => sum + listing.saves, 0),
      totalMessages: listings.reduce((sum, listing) => sum + listing.messages, 0),
      activeListing: listings.filter((listing) => listing.status === 'active').length,
      soldListings: listings.filter((listing) => listing.status === 'sold').length,
    },
  });
}
