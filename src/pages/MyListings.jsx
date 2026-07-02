import { Edit3, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { api } from '../api/client.js';
import ConfirmModal from '../components/ConfirmModal.jsx';
import RoomForm from '../components/RoomForm.jsx';
import Spinner from '../components/Spinner.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

export default function MyListings() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  useDocumentTitle('My Listings');

  function loadRooms() {
    setLoading(true);
    api
      .get('/rooms/my-listings')
      .then((data) => setRooms(data.rooms))
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false));
  }

  useEffect(loadRooms, []);

  async function handleEdit(nextRoom, shouldSubmit) {
    setEditing(nextRoom);
    if (!shouldSubmit) return;
    try {
      const data = await api.patch(`/rooms/${nextRoom._id}`, {
        ...nextRoom,
        capacity: Number(nextRoom.capacity),
        hourlyRate: Number(nextRoom.hourlyRate)
      });
      setRooms((current) => current.map((room) => (room._id === data.room._id ? data.room : room)));
      setEditing(null);
      toast.success('Room updated successfully');
    } catch (error) {
      toast.error(error.message);
    }
  }

  async function handleDelete() {
    try {
      await api.delete(`/rooms/${deleting._id}`);
      setRooms((current) => current.filter((room) => room._id !== deleting._id));
      setDeleting(null);
      toast.success('Room deleted successfully');
    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <section className="section page-section">
      <div className="container section__heading">
        <span className="eyebrow">Owner dashboard</span>
        <h1>My Listings</h1>
        <p>Update room details or remove spaces you no longer control.</p>
      </div>

      <div className="container">
        {loading ? (
          <Spinner label="Loading listings" />
        ) : rooms.length ? (
          <div className="table-card">
            <table>
              <thead>
                <tr>
                  <th>Room</th>
                  <th>Floor</th>
                  <th>Capacity</th>
                  <th>Rate</th>
                  <th>Bookings</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rooms.map((room) => (
                  <tr key={room._id}>
                    <td>
                      <div className="table-room">
                        <img src={room.image} alt={room.name} />
                        <span>{room.name}</span>
                      </div>
                    </td>
                    <td>{room.floor}</td>
                    <td>{room.capacity}</td>
                    <td>${room.hourlyRate}/hr</td>
                    <td>{room.bookingCount}</td>
                    <td>
                      <div className="row-actions">
                        <button className="icon-button" type="button" onClick={() => setEditing(room)} aria-label="Edit room">
                          <Edit3 size={17} />
                        </button>
                        <button className="icon-button danger" type="button" onClick={() => setDeleting(room)} aria-label="Delete room">
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <h2>No listings yet</h2>
            <p>Add your first room when you are ready to accept bookings.</p>
          </div>
        )}
      </div>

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
          message={`This will permanently delete ${deleting.name} and remove linked booking references.`}
          confirmLabel="Delete Room"
          onClose={() => setDeleting(null)}
          onConfirm={handleDelete}
        />
      )}
    </section>
  );
}
