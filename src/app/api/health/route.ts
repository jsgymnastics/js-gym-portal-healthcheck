
import { NextResponse } from 'next/server';
import { Client } from 'pg';
export async function GET() {
  const url = process.env.DATABASE_URL;
  if (!url) return NextResponse.json({ ok:false, error:'Missing DATABASE_URL env var' }, { status: 500 });
  const client = new Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  try {
    await client.connect();
    const res = await client.query('select now() as server_time');
    await client.end();
    return NextResponse.json({ ok:true, message:`Connected. Server time: ${res.rows[0].server_time}` });
  } catch (e:any) {
    return NextResponse.json({ ok:false, error:e.message }, { status: 500 });
  }
}
