import { X } from 'lucide-react';
import { useMemo, useState } from 'react';

const TIMES = Array.from({ length: 13 }, (_, index) => `${String(index + 8).padStart(2, '0')}:00`);

export default function BookingModal({ room, onClose, onConfirm }) {
  const today = new Date().toISOString().slice(0, 10);
  const [booking, setBooking] = useState({
    date: today,
    startTime: '08:00',
    endTime: '09:00',
    specialNote: ''
  });

  const endTimes = useMemo(
    () => TIMES.filter((time) => Number(time.slice(0, 2)) > Number(booking.startTime.slice(0, 2))),
    [booking.startTime]
  );

  const totalCost = useMemo(() => {
    const start = Number(booking.startTime.slice(0, 2));
    const end = Number(booking.endTime.slice(0, 2));
    return Math.max(end - start, 0) * Number(room.hourlyRate);
  }, [booking.endTime, booking.startTime, room.hourlyRate]);

  function update(field, value) {
    const next = { ...booking, [field]: value };
    if (field === 'startTime') {
      const validEnd = TIMES.find((time) => Number(time.slice(0, 2)) > Number(value.slice(0, 2)));
      next.endTime = validEnd || value;
    }
    setBooking(next);
  }

  function handleSubmit(event) {
    event.preventDefault();
    onConfirm({ ...booking, roomId: room._id });
  }

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="modal modal--wide" role="dialog" aria-modal="true" aria-labelledby="booking-title">
        <button className="icon-button modal__close" type="button" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>
        <span className="eyebrow">Reserve room</span>
        <h2 id="booking-title">{room.name}</h2>
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Date
            <input min={today} required type="date" value={booking.date} onChange={(event) => update('date', event.target.value)} />
          </label>
          <label>
            Start Time
            <select value={booking.startTime} onChange={(event) => update('startTime', event.target.value)}>
              {TIMES.slice(0, -1).map((time) => (
                <option key={time}>{time}</option>
              ))}
            </select>
          </label>
          <label>
            End Time
            <select value={booking.endTime} onChange={(event) => update('endTime', event.target.value)}>
              {endTimes.map((time) => (
                <option key={time}>{time}</option>
              ))}
            </select>
          </label>
          <label className="span-2">
            Special Note
            <textarea value={booking.specialNote} onChange={(event) => update('specialNote', event.target.value)} />
          </label>
          <div className="booking-total">
            <span>Total Cost</span>
            <strong>${totalCost}</strong>
          </div>
          <div className="form-actions">
            <button className="button" type="submit">
              Confirm Booking
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
