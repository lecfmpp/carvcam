// Netlify calls this after every verified form entry (the name "submission-created" is what triggers it).
// It copies the beta waitlist to the WiseFunnel CRM (client "CarvCAM"). The entry is already saved in Netlify Forms,
// so a failure here loses nothing. WISEFUNNEL_WEBHOOK_SECRET empty = skipped.
// build.mjs copies this file to netlify/functions/. No dependencies: node_bundler is "none".
const URL_BASE = "https://iwvlmpgeodctctmaacja.supabase.co/functions/v1/external-lead-webhook";
const BETA = "42f783fb-0290-42d4-8320-4a6af56e5cc8";
const LABELS = {
  machine: "Machine", computer: "Computer", makes: "Makes", purpose: "Purpose", pain: "Pain", hardest_part: "Hardest part",
  projects_commit: "Will make 2-3 projects", call_ok: "Open to a call", work_link: "Work link", notes: "Notes", source: "Came from",
};

export const handler = async (event) => {
  const done = { statusCode: 200, body: "ok" };
  try {
    const { payload } = JSON.parse(event.body || "{}");
    const data = payload?.data || {};
    const secret = process.env.WISEFUNNEL_WEBHOOK_SECRET;
    if (!secret || payload?.form_name !== "beta" || !data.email) return done;

    const lead = { name: data.name || data.email, email: data.email };
    for (const [key, label] of Object.entries(LABELS)) {
      const v = data[key] ?? data[`${key}[]`];
      const text = Array.isArray(v) ? v.join(", ") : v;
      if (text) lead[label] = text;
    }
    const res = await fetch(`${URL_BASE}?funnel_id=${BETA}`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-wisefunnel-secret": secret },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
  } catch (e) {
    console.error("wisefunnel lead failed:", e?.message || e);
  }
  return done;
};
