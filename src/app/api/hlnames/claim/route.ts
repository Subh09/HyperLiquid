import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const { name, address, signature, timestamp } = body || {};
    if (!name || !address || !signature) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const base = process.env.HLNAMES_API_BASE || "https://api.hlnames.xyz/api";
    const apiKey = process.env.HLNAMES_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "Server missing HLNAMES_API_KEY" }, { status: 500 });
    }

    const upstream = `${base}/names/claim`;
    const res = await fetch(upstream, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "x-api-key": apiKey,
      },
      body: JSON.stringify({ name, address, signature, timestamp: timestamp || Date.now() }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return NextResponse.json({ success: false, error: data?.message || `Upstream error ${res.status}` }, { status: res.status });
    }

    return NextResponse.json(data, { status: 200 });
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e?.message || "Unexpected error" }, { status: 500 });
  }
}
