import "server-only";

import { ObjectId } from "mongodb";

import { getDb, isDbConfigured } from "./db";
import { COLLECTIONS, type GuestPostDoc, type GuestPostStatus } from "./models";

/** Dashboard shape: ObjectId and Date serialized for the client. */
export type GuestPostRow = {
  id: string;
  name: string;
  email: string;
  website?: string;
  topic: string;
  category?: string;
  pitch: string;
  samples?: string;
  status: GuestPostStatus;
  emailed: boolean;
  emailError?: string;
  createdAt: string;
};

function toRow(d: GuestPostDoc & { _id: ObjectId }): GuestPostRow {
  return {
    id: d._id.toString(),
    name: d.name,
    email: d.email,
    website: d.website,
    topic: d.topic,
    category: d.category,
    pitch: d.pitch,
    samples: d.samples,
    status: d.status,
    emailed: d.emailed,
    emailError: d.emailError,
    createdAt: d.createdAt.toISOString(),
  };
}

/**
 * Every pitch, newest first.
 *
 * Returns an empty list when no database is configured, so the dashboard shows
 * its empty state during a build with no MONGODB_URI instead of failing.
 */
export async function listGuestPosts(): Promise<GuestPostRow[]> {
  if (!isDbConfigured()) return [];
  const db = await getDb();
  const docs = await db
    .collection<GuestPostDoc>(COLLECTIONS.guestPosts)
    .find({})
    .sort({ createdAt: -1 })
    .limit(500)
    .toArray();
  return docs.map((d) => toRow(d as GuestPostDoc & { _id: ObjectId }));
}
