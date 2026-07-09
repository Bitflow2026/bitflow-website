interface Env {
  DB?: D1Database;
  ADMIN_PASSWORD?: string;
}

const json = (data: unknown, init?: ResponseInit) =>
  new Response(JSON.stringify(data), {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
  });

export async function onRequestGet(context: EventContext<Env, string, unknown>) {
  const { request, env } = context;

  if (!env.ADMIN_PASSWORD) {
    return json({ error: "ADMIN_PASSWORD is not configured." }, { status: 503 });
  }

  const auth = request.headers.get("Authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";

  if (token !== env.ADMIN_PASSWORD) {
    return json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!env.DB) {
    return json({ error: "D1 database binding DB is not configured." }, { status: 503 });
  }

  try {
    const result = await env.DB.prepare(
      `SELECT id, name, email, company, message, submitted_at
       FROM contact_submissions
       ORDER BY submitted_at DESC`
    ).all();

    return json(result.results || []);
  } catch (error) {
    console.error(error);
    return json({ error: "Failed to fetch submissions." }, { status: 500 });
  }
}
