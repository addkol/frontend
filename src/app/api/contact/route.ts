import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const data = await req.json();

  console.log('Получено сообщение:', data);

  // Здесь можно добавить отправку на почту или в базу данных

  return NextResponse.json({ message: 'Сообщение отправлено!' });
}
