import { CalendarPlus, Edit3, Trash2, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { api } from '../api/client.js';
import AmenityChips from '../components/AmenityChips.jsx';
import BookingModal from '../components/BookingModal.jsx';
import ConfirmModal from '../components/ConfirmModal.jsx';
import RoomForm from '../components/RoomForm.jsx';
import Spinner from '../components/Spinner.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

export default function RoomDetails() {
  const { id } = useParams();
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();
  useDocumentTitle(room?.name || 'Room Details');

  useEffect(() => {
    api
      .get(`/rooms/${id}`)
      .then((data) => setRoom(data.room))
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner label="Loading room details" />;
  if (!room) {
    return (
      <section className="section page-section">
        <div className="container empty-state">
          <h1>Room not found</h1>
          <Link className="button" to="/rooms">Back to Rooms</Link>
        </div>
      </section>
    );
  }

  const ownerId = typeof room.owner === 'object' ? room.owner._id : room.owner;
  const isOwner = user?._id === ownerId;

  async function confirmBooking(payload) {
    try {
      const data = await api.post('/bookings', payload);
      setRoom((current) => ({ ...current, bookingCount: data.roomBookingCount }));
      setBookingOpen(false);
      toast.success('Room booked successfully!');
    } catch (error) {
      toast.error(error.message);
    }
  }

  async function handleEdit(nextRoom, shouldSubmit) {
    setEditing(nextRoom);
    if (!shouldSubmit) return;
    try {
      const data = await api.patch(`/rooms/${room._id}`, {
        ...nextRoom,
        capacity: Number(nextRoom.capacity),
        hourlyRate: Number(nextRoom.hourlyRate)
      });
      setRoom(data.room);
      setEditing(null);
      toast.success('Room updated successfully');
    } catch (error) {
      toast.error(error.message);
    }
  }

  async function handleDelete() {
    try {
      await api.delete(`/rooms/${room._id}`);
      toast.success('Room deleted successfully');
      navigate('/rooms');
    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <section className="section page-section">
      <div className="container details-grid">
        <div className="details-media">
          <img src={room.image} alt={room.name} />
        </div>
        <article className="details-copy">
          <span className="eyebrow">{room.floor}</span>
          <h1>{room.name}</h1>
          <p>{room.description}</p>
          <AmenityChips amenities={room.amenities} max={10} />
          <div className="details-stats">
            <span><Users size={18} aria-hidden="true" /> {room.capacity} people</span>
            <span>${room.hourlyRate}/hr</span>
            <span>{room.bookingCount} bookings</span>
          </div>
          <div className="details-actions">
            {user ? (
              <button className="button" type="button" onClick={() => setBookingOpen(true)}>
                <CalendarPlus size={18} aria-hidden="true" /> Book Now
              </button>
            ) : (
              <Link className="button" to="/login">
                Login to Book
              </Link>
            )}
            {isOwner && (
              <>
                <button className="button button--ghost" type="button" onClick={() => setEditing(room)}>
                  <Edit3 size={17} aria-hidden="true" /> Edit
                </button>
                <button className="button button--danger" type="button" onClick={() => setDeleting(true)}>
                  <Trash2 size={17} aria-hidden="true" /> Delete
                </button>
              </>
            )}
          </div>
        </article>
      </div>

      {bookingOpen && <BookingModal room={room} onClose={() => setBookingOpen(false)} onConfirm={confirmBooking} />}
      {editing && (
        <div className="modal-backdrop" role="presentation">
          <section className="modal modal--wide" role="dialog" aria-modal="true">
            <h2>Edit Room</h2>
            <RoomForm value={editing} submitLabel="Update Room" onSubmit={handleEdit} />
          </section>
        </div>
      )}
      {deleting && (
        <ConfirmModal
          title="Delete room?"
          message={`This will permanently delete ${room.name}.`}
          confirmLabel="Delete Room"
          onClose={() => setDeleting(false)}
          onConfirm={handleDelete}
        />
      )}
    </section>
  );
}
