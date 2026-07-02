import { AMENITIES } from '../data/amenities.js';

const initialRoom = {
  name: '',
  description: '',
  image: '',
  floor: '',
  capacity: '',
  hourlyRate: '',
  amenities: []
};

export default function RoomForm({ value = initialRoom, submitLabel = 'Save Room', onSubmit }) {
  const room = { ...initialRoom, ...value };

  function update(field, nextValue) {
    onSubmit({ ...room, [field]: nextValue }, false);
  }

  function toggleAmenity(amenity) {
    const hasAmenity = room.amenities.includes(amenity);
    update(
      'amenities',
      hasAmenity ? room.amenities.filter((item) => item !== amenity) : [...room.amenities, amenity]
    );
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(room, true);
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <label>
        Room Name
        <input required value={room.name} onChange={(event) => update('name', event.target.value)} />
      </label>
      <label>
        Image URL
        <input
          required
          type="url"
          value={room.image}
          onChange={(event) => update('image', event.target.value)}
        />
      </label>
      <label className="span-2">
        Description
        <textarea
          required
          minLength="20"
          value={room.description}
          onChange={(event) => update('description', event.target.value)}
        />
      </label>
      <label>
        Floor
        <input required value={room.floor} onChange={(event) => update('floor', event.target.value)} />
      </label>
      <label>
        Seat Capacity
        <input
          required
          min="1"
          type="number"
          value={room.capacity}
          onChange={(event) => update('capacity', event.target.value)}
        />
      </label>
      <label>
        Hourly Rate
        <input
          required
          min="1"
          type="number"
          value={room.hourlyRate}
          onChange={(event) => update('hourlyRate', event.target.value)}
        />
      </label>
      <fieldset className="span-2 checkbox-fieldset">
        <legend>Amenities</legend>
        {AMENITIES.map((amenity) => (
          <label className="checkbox-row" key={amenity}>
            <input
              type="checkbox"
              checked={room.amenities.includes(amenity)}
              onChange={() => toggleAmenity(amenity)}
            />
            {amenity}
          </label>
        ))}
      </fieldset>
      <div className="span-2 form-actions">
        <button className="button" type="submit">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
