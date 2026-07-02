import { ArrowRight, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AmenityChips from './AmenityChips.jsx';

export default function RoomCard({ room }) {
  return (
    <motion.article
      className="room-card"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <img src={room.image} alt={room.name} className="room-card__image" />
      <div className="room-card__body">
        <div>
          <p className="eyebrow">{room.floor}</p>
          <h3>{room.name}</h3>
          <p className="room-card__description">{room.description}</p>
        </div>
        <AmenityChips amenities={room.amenities} />
        <div className="room-card__meta">
          <span>
            <Users size={17} aria-hidden="true" /> {room.capacity} people
          </span>
          <strong>${room.hourlyRate}/hr</strong>
        </div>
        <Link className="button button--ghost room-card__button" to={`/rooms/${room._id}`}>
          View Details <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </motion.article>
  );
}
