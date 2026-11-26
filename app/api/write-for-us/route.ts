import { NextResponse } from "next/server";

import { getDb, isDbConfigured } from "@/lib/db";
import { sendGuestPostNotification } from "@/lib/mail";
import { COLLECTIONS, type GuestPostDoc } from "@/lib/models";

/**
 * Pitch endpoint for the Write for Us form.
 *
 * Same order as /api/contact: the pitch is STORED first, then the email is
 * attempted. The database row is the record and the dashboard reads it, so an
 * SMTP problem can never lose a pitch.
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Trim, and cap length so a pasted essay cannot bloat a document. */
function field(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false }, { status: 400 });
  }

  /**
   * Honeypot. The field is hidden from people and screen readers, so only a
   * bot fills it. Answer with success so the bot has no signal to adapt to,
   * and store nothing.
   */
  if (field(body.company_site, 200)) {
    return NextResponse.json({ success: true });
  }

  const name = field(body.name, 200);
  const email = field(body.email, 320);
  const website = field(body.website, 500);
  const topic = field(body.topic, 300);
  const category = field(body.category, 100);
  const pitch = field(body.pitch, 5000);
  const samples = field(body.samples, 2000);

  if (!name || !EMAIL.test(email) || !topic || !pitch || body.guidelines !== "on") {
    return NextResponse.json({ success: false }, { status: 400 });
  }

  if (!isDbConfigured()) {
    console.error("[write-for-us] MONGODB_URI is not set — pitch NOT saved:", email);
    return NextResponse.json({ success: false }, { status: 500 });
  }

  const doc: GuestPostDoc = {
    name,
    email,
    ...(website ? { website } : {}),
    topic,
    ...(category ? { category } : {}),
    pitch,
    ...(samples ? { samples } : {}),
    status: "new",
    emailed: false,
    userAgent: request.headers.get("user-agent")?.slice(0, 400) ?? undefined,
    createdAt: new Date(),
  };

  let id;
  try {
    const db = await getDb();
    const res = await db.collection<GuestPostDoc>(COLLECTIONS.guestPosts).insertOne(doc);
    id = res.insertedId;
  } catch (err) {
    console.error("[write-for-us] failed to store pitch:", err);
    return NextResponse.json({ success: false }, { status: 500 });
  }

  // Awaited: a serverless container is frozen once the response returns, so a
  // floating promise would be killed before the mail is sent.
  const error = await sendGuestPostNotification({
    name,
    email,
    website,
    topic,
    category,
    pitch,
    samples,
  });

  if (error) {
    console.error("[write-for-us] stored, but notification failed:", error);
  }

  try {
    const db = await getDb();
    await db
      .collection<GuestPostDoc>(COLLECTIONS.guestPosts)
      .updateOne({ _id: id }, { $set: { emailed: !error, ...(error ? { emailError: error } : {}) } });
  } catch {
    // The pitch is safe; only the delivery flag is stale.
  }

  return NextResponse.json({ success: true });
}
