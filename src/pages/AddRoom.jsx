import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { api } from '../api/client.js';
import RoomForm from '../components/RoomForm.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

const emptyRoom = {
  name: '',
  description: '',
  image: '',
  floor: '',
  capacity: '',
  hourlyRate: '',
  amenities: []
};

export default function AddRoom() {
  const [room, setRoom] = useState(emptyRoom);
  const navigate = useNavigate();
  useDocumentTitle('Add Room');

  async function handleRoomForm(nextRoom, shouldSubmit) {
    setRoom(nextRoom);
    if (!shouldSubmit) return;

    try {
      await api.post('/rooms', {
        ...nextRoom,
        capacity: Number(nextRoom.capacity),
        hourlyRate: Number(nextRoom.hourlyRate)
      });
      toast.success('Room added successfully');
      navigate('/my-listings');
    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <section className="section page-section">
      <div className="container section__heading">
        <span className="eyebrow">Owner tools</span>
        <h1>Add Room</h1>
        <p>Create a clear, searchable listing for students who need a quiet place to work.</p>
      </div>
      <div className="container form-panel">
        <RoomForm value={room} submitLabel="Add Room" onSubmit={handleRoomForm} />
      </div>
    </section>
  );
}
