import { Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { api } from '../api/client.js';
import RoomCard from '../components/RoomCard.jsx';
import Spinner from '../components/Spinner.jsx';
import { AMENITIES } from '../data/amenities.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [maxRate, setMaxRate] = useState('');
  useDocumentTitle('Available Rooms');

  const query = useMemo(() => {
    const params = new URLSearchParams();
    if (search.trim()) params.set('search', search.trim());
    if (selectedAmenities.length) params.set('amenities', selectedAmenities.join(','));
    if (maxRate) params.set('maxRate', maxRate);
    return params.toString();
  }, [search, selectedAmenities, maxRate]);

  useEffect(() => {
    setLoading(true);
    api
      .get(`/rooms${query ? `?${query}` : ''}`)
      .then((data) => setRooms(data.rooms))
      .catch(() => setRooms([]))
      .finally(() => setLoading(false));
  }, [query]);

  function toggleAmenity(amenity) {
    setSelectedAmenities((current) =>
      current.includes(amenity) ? current.filter((item) => item !== amenity) : [...current, amenity]
    );
  }

  return (
    <section className="section page-section">
      <div className="container section__heading">
        <span className="eyebrow">Browse spaces</span>
        <h1>Available Rooms</h1>
        <p>Search by name, filter by amenities, and pick a focused slot that fits your day.</p>
      </div>

      <div className="container filters">
        <label className="search-field">
          <Search size={18} aria-hidden="true" />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search room name" />
        </label>
        <label>
          Max hourly rate
          <input min="1" type="number" value={maxRate} onChange={(event) => setMaxRate(event.target.value)} />
        </label>
        <div className="filter-chips">
          {AMENITIES.map((amenity) => (
            <button
              className={`filter-chip ${selectedAmenities.includes(amenity) ? 'is-active' : ''}`}
              key={amenity}
              type="button"
              onClick={() => toggleAmenity(amenity)}
            >
              {amenity}
            </button>
          ))}
        </div>
      </div>

      <div className="container">
        {loading ? (
          <Spinner label="Finding rooms" />
        ) : rooms.length ? (
          <div className="room-grid">
            {rooms.map((room) => (
              <RoomCard key={room._id} room={room} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h2>No rooms found</h2>
            <p>Try clearing one filter or searching with a shorter room name.</p>
          </div>
        )}
      </div>
    </section>
  );
}
