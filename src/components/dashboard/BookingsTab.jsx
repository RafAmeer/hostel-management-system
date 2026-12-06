import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import { formatDateTime } from "../../lib/formatters";
import ClearHistoryButton from "./ClearHistoryButton";
import { useClearedHistory } from "../../lib/clearedHistory";

const STATUS_LABELS = {
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
  cancelled: "Cancelled",
};

function statusTone(status) {
  if (status === "approved") return "ok";
  if (status === "rejected") return "danger";
  if (status === "cancelled") return "neutral";
  return "warn";
}

// One booking row. A PENDING request can be cancelled by the student
// (tap once to arm, tap again within 4 s to confirm), which frees up the
// one-booking-per-semester slot so they can request a different room.
// Approved bookings can't be cancelled here: that goes through the warden.
function BookingRow({ b, userId, onChanged }) {
  const [armed, setArmed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!armed) return undefined;
    const t = setTimeout(() => setArmed(false), 4000);
    return () => clearTimeout(t);
  }, [armed]);

  const cancel = async () => {
    if (!armed) {
      setArmed(true);
      setError("");
      return;
    }
    setArmed(false);
    setBusy(true);
    const { data, error: err } = await supabase
      .from("bookings")
      .update({ status: "cancelled" })
      .eq("id", b.id)
      .eq("student_id", userId)
      .eq("status", "pending")
      .select("id");
    setBusy(false);
    if (err || !data?.length) {
      setError(
        err
          ? `Couldn't cancel: ${err.message}`
          : "Couldn't cancel. The warden may have already decided on this request. Refresh the page to see the latest status."
      );
      return;
    }
    onChanged?.();
  };

  return (
    <div className="list-row list-row--wrap">
      <div>
        <p className="list-row__title">
          Room <mark className="hl">{b.room_number ?? b.room_id}</mark>
          {b.hostel ? ` · ${b.hostel}` : ""}
        </p>
        <p className="list-row__meta">
          {b.semester} &middot; requested {formatDateTime(b.created_at)}
        </p>
        {error && <p className="message message--error">{error}</p>}
      </div>
      <div className="list-row__actions">
        <span className={"badge badge--" + statusTone(b.status)}>
          {STATUS_LABELS[b.status] ?? b.status}
        </span>
        {b.status === "pending" && (
          <button
            type="button"
            className="btn-outline btn-sm"
            disabled={busy}
            onClick={cancel}
            aria-label={`Cancel booking request for room ${b.room_number ?? ""}`}
          >
            {busy ? "Cancelling…" : armed ? "Confirm cancel?" : "Cancel request"}
          </button>
        )}
      </div>
    </div>
  );
}

// Shows every booking request the student has made, newest first (matches
// the order `loadAll` in StudentDashboard already fetches them in), each
// tagged with where it's at in the warden's approval flow.
function BookingsTab({ bookings, userId, onChanged }) {
  const history = useClearedHistory("bookings", userId);
  // Rejected / cancelled requests can be cleared; pending and approved ones
  // are still relevant, so they always stay.
  const finished = (b) => b.status === "rejected" || b.status === "cancelled";
  const { shown, hidden, clearable } = history.view(bookings, finished);

  return (
    <div className="tab">
      <h2 className="tab__title">Status</h2>

      <ClearHistoryButton
        canClear={clearable.length > 0}
        hidden={hidden}
        showAll={history.showAll}
        onClear={() => history.clear(clearable)}
        onToggleShowAll={history.toggleShowAll}
        note="Clears rejected and cancelled requests. Pending and approved bookings stay."
      />

      {bookings.length === 0 ? (
        <div className="glass-panel placeholder-panel">
          <p>You haven't requested a room yet. Head to Rooms to submit a booking.</p>
        </div>
      ) : (
        <div className="list">
          {shown.map((b) => (
            <BookingRow key={b.id} b={b} userId={userId} onChanged={onChanged} />
          ))}
        </div>
      )}
    </div>
  );
}

export default BookingsTab;
