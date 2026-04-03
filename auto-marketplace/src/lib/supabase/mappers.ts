type Row = Record<string, unknown>;

function readField<T>(row: Row, ...keys: string[]) {
  for (const key of keys) {
    if (key in row && row[key] !== undefined && row[key] !== null) {
      return row[key] as T;
    }
  }

  return undefined;
}

function readNumber(row: Row, ...keys: string[]) {
  const value = readField<number | string>(row, ...keys);

  if (value === undefined) {
    return undefined;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function readString(row: Row, ...keys: string[]) {
  const value = readField<string>(row, ...keys);
  return typeof value === 'string' ? value : undefined;
}

function readBoolean(row: Row, ...keys: string[]) {
  const value = readField<boolean>(row, ...keys);
  return typeof value === 'boolean' ? value : undefined;
}

export function mapCarRow(row: Row) {
  return {
    id: readNumber(row, 'id') ?? 0,
    brand: readString(row, 'brand') ?? '',
    model: readString(row, 'model') ?? '',
    year: readNumber(row, 'year') ?? 0,
    price: readNumber(row, 'price') ?? 0,
    mileage: readNumber(row, 'mileage') ?? 0,
    fuel: readString(row, 'fuel') ?? '',
    transmission: readString(row, 'transmission') ?? '',
    location: readString(row, 'location') ?? '',
    verified: readBoolean(row, 'verified') ?? false,
    seller: readField<Row>(row, 'seller') ?? null,
  };
}

export function mapListingRow(row: Row) {
  return {
    id: readNumber(row, 'id') ?? 0,
    carId: readNumber(row, 'carId', 'car_id') ?? 0,
    sellerId: readString(row, 'sellerId', 'seller_id') ?? null,
    status: readString(row, 'status') ?? 'active',
    views: readNumber(row, 'views') ?? 0,
    saves: readNumber(row, 'saves') ?? 0,
    messages: readNumber(row, 'messages') ?? 0,
    leads: readNumber(row, 'leads') ?? 0,
    createdAt: readString(row, 'createdAt', 'created_at') ?? null,
    publishedAt: readString(row, 'publishedAt', 'published_at') ?? null,
  };
}

export function mapMessageRow(row: Row) {
  return {
    id: readNumber(row, 'id') ?? 0,
    senderId: readString(row, 'senderId', 'sender_id') ?? '',
    senderName: readString(row, 'senderName', 'sender_name') ?? '',
    carId: readNumber(row, 'carId', 'car_id') ?? 0,
    carTitle: readString(row, 'carTitle', 'car_title') ?? '',
    lastMessage: readString(row, 'lastMessage', 'last_message') ?? '',
    timestamp: readString(row, 'timestamp') ?? new Date(0).toISOString(),
    unread: readBoolean(row, 'unread') ?? false,
    avatar: readString(row, 'avatar') ?? '👤',
  };
}
