import { requireUserPage } from "@/lib/auth";
import { listGuestPosts } from "@/lib/guest-posts";
import { isMailConfigured } from "@/lib/mail";
import type { GuestPostStatus } from "@/lib/models";
import { deleteGuestPostAction, setGuestPostStatusAction } from "../actions";

export const dynamic = "force-dynamic";

function when(iso: string) {
  return new Date(iso).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

/** Only http(s) links become clickable; anything else is shown as text. */
function safeHref(url: string): string | null {
  return /^https?:\/\//i.test(url) ? url : null;
}

const STATUS_PILL: Record<GuestPostStatus, { cls: string; label: string }> = {
  new: { cls: "adm-pill--draft", label: "New" },
  accepted: { cls: "adm-pill--published", label: "Accepted" },
  declined: { cls: "adm-pill--archived", label: "Declined" },
};

/** The buttons offered for each status: always the other two. */
const NEXT_STATUS: Record<GuestPostStatus, { status: GuestPostStatus; label: string }[]> = {
  new: [
    { status: "accepted", label: "Accept" },
    { status: "declined", label: "Decline" },
  ],
  accepted: [
    { status: "new", label: "Reopen" },
    { status: "declined", label: "Decline" },
  ],
  declined: [
    { status: "new", label: "Reopen" },
    { status: "accepted", label: "Accept" },
  ],
};

export default async function GuestPostsIndex() {
  await requireUserPage();
  const rows = await listGuestPosts();
  const fresh = rows.filter((r) => r.status === "new").length;
  const accepted = rows.filter((r) => r.status === "accepted").length;

  return (
    <>
      <div className="adm__head">
        <div>
          <h1>Guest posts</h1>
          <p>
            Pitches sent through the Write for Us page. Stored here first, then emailed, so a mail
            problem can never lose one.
          </p>
        </div>
      </div>

      {!isMailConfigured() && (
        <div className="adm-banner adm-banner--error">
          SMTP is not configured, so no notification emails are being sent. Pitches are still being
          saved and listed below.
        </div>
      )}

      <div className="adm-stats">
        <div className="adm-stat">
          <strong>{rows.length}</strong>
          <span>Total</span>
        </div>
        <div className="adm-stat">
          <strong>{fresh}</strong>
          <span>Needs review</span>
        </div>
        <div className="adm-stat">
          <strong>{accepted}</strong>
          <span>Accepted</span>
        </div>
      </div>

      <div className="adm-card">
        {rows.length === 0 ? (
          <div className="adm-empty">
            No pitches yet. Submissions to the Write for Us form will appear here.
          </div>
        ) : (
          <div className="adm-tablewrap">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Received</th>
                  <th>From</th>
                  <th>Topic</th>
                  <th>Pitch</th>
                  <th>Status</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => {
                  const site = r.website ? safeHref(r.website) : null;
                  const pill = STATUS_PILL[r.status] ?? STATUS_PILL.new;
                  return (
                    <tr key={r.id} style={r.status === "declined" ? { opacity: 0.55 } : undefined}>
                      <td style={{ whiteSpace: "nowrap" }}>{when(r.createdAt)}</td>
                      <td>
                        <strong>{r.name}</strong>
                        <br />
                        <a className="adm-btn--link" href={`mailto:${r.email}`}>
                          {r.email}
                        </a>
                        {r.website && (
                          <>
                            <br />
                            {site ? (
                              <a
                                className="adm-btn--link"
                                href={site}
                                target="_blank"
                                rel="noopener noreferrer nofollow"
                              >
                                {r.website}
                              </a>
                            ) : (
                              <span className="adm-sub">{r.website}</span>
                            )}
                          </>
                        )}
                      </td>
                      <td style={{ maxWidth: 260 }}>
                        <strong>{r.topic}</strong>
                        {r.category && (
                          <>
                            <br />
                            <span className="adm-sub">{r.category}</span>
                          </>
                        )}
                      </td>
                      <td style={{ maxWidth: 420, whiteSpace: "pre-wrap" }}>
                        {r.pitch}
                        {r.samples && (
                          <>
                            <br />
                            <br />
                            <span className="adm-sub">Samples: {r.samples}</span>
                          </>
                        )}
                      </td>
                      <td>
                        <span className={`adm-pill ${pill.cls}`}>{pill.label}</span>
                        {!r.emailed && (
                          <>
                            <br />
                            <span
                              className="adm-pill adm-pill--archived"
                              title={r.emailError ?? "Notification not sent"}
                            >
                              Email failed
                            </span>
                          </>
                        )}
                      </td>
                      <td>
                        <div className="adm-actions">
                          {(NEXT_STATUS[r.status] ?? NEXT_STATUS.new).map((n) => (
                            <form action={setGuestPostStatusAction} key={n.status}>
                              <input type="hidden" name="id" value={r.id} />
                              <input type="hidden" name="status" value={n.status} />
                              <button className="adm-btn adm-btn--sm adm-btn--ghost" type="submit">
                                {n.label}
                              </button>
                            </form>
                          ))}
                          <form action={deleteGuestPostAction}>
                            <input type="hidden" name="id" value={r.id} />
                            <button className="adm-btn adm-btn--sm adm-btn--ghost" type="submit">
                              Delete
                            </button>
                          </form>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
