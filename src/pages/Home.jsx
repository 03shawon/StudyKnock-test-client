import { ArrowRight, CalendarClock, CheckCircle2, DoorOpen, ShieldCheck, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client.js';
import RoomCard from '../components/RoomCard.jsx';
import Spinner from '../components/Spinner.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

export default function Home() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  useDocumentTitle('Home');

  useEffect(() => {
    api
      .get('/rooms/latest')
      .then((data) => setRooms(data.rooms))
      .catch(() => setRooms([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <span className="pill">Campus focus starts here</span>
            <h1>Find Your Perfect Study Room</h1>
            <p>
              Browse and book quiet, private study rooms in your library. List your own room and help
              students protect their best thinking hours.
            </p>
            <div className="hero__actions">
              <Link className="button button--large" to="/rooms">
                Explore Rooms <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link className="button button--ghost button--large" to="/add-room">
                List a Room
              </Link>
            </div>
          </div>
          <div className="hero__media" aria-label="Modern library study room collage">
            <img
              src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=85"
              alt="Library table with warm study lighting"
            />
            <div className="hero__stat">
              <strong>08:00-20:00</strong>
              <span>Hourly slots checked for conflicts</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container section__heading">
          <span className="eyebrow">Latest rooms</span>
          <h2>Available Study Rooms</h2>
          <p>Freshly listed spaces pulled from the newest rooms in the database.</p>
        </div>
        <div className="container">
          {loading ? (
            <Spinner label="Loading rooms" />
          ) : (
            <div className="room-grid">
              {rooms.map((room) => (
                <RoomCard key={room._id} room={room} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section band" id="about">
        <div className="container feature-row">
          <div className="section__heading align-left">
            <span className="eyebrow">Built for real schedules</span>
            <h2>Bookings stay collision-free</h2>
            <p>
              StudyNook checks requested room, date, start time, and end time before confirming a slot,
              so students do not arrive to a room someone else already claimed.
            </p>
          </div>
          <div className="feature-list">
            {[
              ['Protected cookies', ShieldCheck],
              ['Owner-only editing', DoorOpen],
              ['Live total cost', CalendarClock],
              ['Status-aware booking controls', CheckCircle2]
            ].map(([label, Icon]) => (
              <div className="feature-tile" key={label}>
                <Icon size={22} aria-hidden="true" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-panel">
          <div>
            <span className="eyebrow">Owner workflow</span>
            <h2>Turn spare study rooms into bookable campus resources</h2>
            <p>
              Add room details once, then update amenities, rates, photos, and availability-facing
              details from your private listing dashboard.
            </p>
          </div>
          <div className="timeline">
            {['Create a listing', 'Students book clear slots', 'Manage bookings from one dashboard'].map((item, index) => (
              <div className="timeline__item" key={item}>
                <span>{index + 1}</span>
                <p>{item}</p>
                <Sparkles size={18} aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
