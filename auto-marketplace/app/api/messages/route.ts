import { NextRequest, NextResponse } from 'next/server';
import { isSupabaseConfigured } from '@/src/lib/supabase/env';
import { mapMessageRow } from '@/src/lib/supabase/mappers';
import { createSupabaseServerClient } from '@/src/lib/supabase/server';

interface CreateMessageBody {
  senderId?: string;
  senderName?: string;
  carId?: number;
  carTitle?: string;
  message?: string;
  avatar?: string;
}

export async function GET(request: NextRequest) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: 'Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.' },
      { status: 503 }
    );
  }

  const searchParams = request.nextUrl.searchParams;
  const senderId = searchParams.get('senderId');
  const supabase = await createSupabaseServerClient();

  let query = supabase.from('messages').select('*');

  if (senderId) {
    query = query.eq('sender_id', senderId);
  }

  const { data, error } = await query.order('timestamp', { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const messages = (data ?? []).map(mapMessageRow);

  return NextResponse.json({
    messages,
    unreadCount: messages.filter((message) => message.unread).length,
    total: messages.length,
  });
}

export async function POST(request: NextRequest) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: 'Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.' },
      { status: 503 }
    );
  }

  const body = (await request.json()) as CreateMessageBody;

  if (!body.senderId || !body.senderName || !body.carId || !body.carTitle || !body.message) {
    return NextResponse.json(
      { error: 'senderId, senderName, carId, carTitle and message are required' },
      { status: 400 }
    );
  }

  const supabase = await createSupabaseServerClient();

  const { data, error } = await supabase
    .from('messages')
    .insert({
      sender_id: body.senderId,
      sender_name: body.senderName,
      car_id: body.carId,
      car_title: body.carTitle,
      last_message: body.message,
      unread: false,
      avatar: body.avatar || '👤',
    })
    .select('*')
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(mapMessageRow(data), { status: 201 });
}
