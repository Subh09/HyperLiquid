import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const domain = searchParams.get("domain");
    if (!domain) {
      return NextResponse.json({ error: "Missing 'domain' parameter" }, { status: 400 });
    }

    const base = (process.env.HLNAMES_API_BASE || "https://api.hlnames.xyz/api").replace(/\/$/, "");
    const apiKey = process.env.HLNAMES_API_KEY;
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

    if (!apiKey) {
      return NextResponse.json({ error: "Server missing HLNAMES_API_KEY" }, { status: 500 });
    }
    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json({ error: "Server missing SUPABASE_URL or SUPABASE_ANON_KEY" }, { status: 500 });
    }

    // 1) Get namehash from HL Names utils
    const nhRes = await fetch(`${base}/utils/namehash/${encodeURIComponent(domain)}`, {
      headers: { Accept: "application/json", "x-api-key": apiKey },
      cache: "no-store",
    });
    const nhJson: any = await nhRes.json().catch(() => ({}));
    if (!nhRes.ok || !nhJson?.nameHash) {
      const message = nhJson?.message || `Upstream namehash error ${nhRes.status}`;
      return NextResponse.json({ error: message }, { status: nhRes.ok ? 500 : nhRes.status });
    }
    const nameHash = nhJson.nameHash as string;

    // 2) Query Supabase for the namehash record
    const sbRes = await fetch(
      `${supabaseUrl.replace(/\/$/, "")}/rest/v1/mainnet_names?select=*&namehash=eq.${encodeURIComponent(nameHash)}`,
      {
        headers: {
          Accept: "application/vnd.pgrst.object+json",
          apikey: supabaseAnonKey,
          authorization: `Bearer ${supabaseAnonKey}`,
          "accept-profile": "public",
        },
        cache: "no-store",
      }
    );

    // If not found, PostgREST returns 406 or 200 with null depending on config; handle generically
    const details = await sbRes.json().catch(() => null);
    if (!sbRes.ok) {
      return NextResponse.json({ error: `Supabase error ${sbRes.status}` }, { status: sbRes.status });
    }

    if (!details) {
      return NextResponse.json({ found: false, nameHash }, { status: 200 });
    }

    // Success
    return NextResponse.json({ found: true, nameHash, details }, { status: 200 });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "Unexpected error" }, { status: 500 });
  }
}
