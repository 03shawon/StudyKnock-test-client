import { Ban } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { api } from '../api/client.js';
import ConfirmModal from '../components/ConfirmModal.jsx';
import Spinner from '../components/Spinner.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelTarget, setCancelTarget] = useState(null);
  useDocumentTitle('My Bookings');

  useEffect(() => {
    api
      .get('/bookings/my')
      .then((data) => setBookings(data.bookings))
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false));
  }, []);

  function canCancel(booking) {
    return booking.status === 'confirmed' && booking.date >= new Date().toISOString().slice(0, 10);
  }

  async function handleCancel() {
    try {
      const data = await api.patch(`/bookings/${cancelTarget._id}/cancel`, {});
      setBookings((current) => current.map((booking) => (booking._id === data.booking._id ? data.booking : booking)));
      setCancelTarget(null);
      toast.success('Booking cancelled');
    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <section className="section page-section">
      <div className="container section__heading">
        <span className="eyebrow">Your schedule</span>
        <h1>My Bookings</h1>
        <p>Track confirmed sessions and cancel future bookings when your plans change.</p>
      </div>

      <div className="container">
        {loading ? (
          <Spinner label="Loading bookings" />
        ) : bookings.length ? (
          <div className="booking-list">
            {bookings.map((booking) => (
              <article className="booking-card" key={booking._id}>
                <img src={booking.room?.image} alt={booking.room?.name || 'Booked room'} />
                <div>
                  <span className={`status ${booking.status}`}>{booking.status}</span>
                  <h2>{booking.room?.name || 'Deleted room'}</h2>
                  <p>
                    {booking.date} from {booking.startTime} to {booking.endTime}
                  </p>
                  <strong>${booking.totalCost}</strong>
                </div>
                {canCancel(booking) && (
                  <button className="button button--danger" type="button" onClick={() => setCancelTarget(booking)}>
                    <Ban size={17} aria-hidden="true" /> Cancel
                  </button>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h2>You have no bookings yet.</h2>
            <p>Browse rooms and reserve a focused block when your study plan is ready.</p>
          </div>
        )}
      </div>
      {cancelTarget && (
        <ConfirmModal
          title="Cancel booking?"
          message={`Cancel your booking for ${cancelTarget.room?.name || 'this room'} on ${cancelTarget.date}?`}
          confirmLabel="Cancel Booking"
          onClose={() => setCancelTarget(null)}
          onConfirm={handleCancel}
        />
      )}
    </section>
  );
}
