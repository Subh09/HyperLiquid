import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "50", 10);

    const base = process.env.HLNAMES_API_BASE || "https://api.hlnames.xyz/api";
    const apiKey = process.env.HLNAMES_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "Server missing HLNAMES_API_KEY" }, { status: 500 });
    }

    const upstream = `${base}/names?page=${page}&limit=${limit}`;
    const res = await fetch(upstream, {
      headers: {
        "Accept": "application/json",
        "x-api-key": apiKey,
      },
      cache: "no-store",
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return NextResponse.json({ error: data?.message || `Upstream error ${res.status}` }, { status: res.status });
    }

    return NextResponse.json(data, { status: 200 });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "Unexpected error" }, { status: 500 });
  }
}
