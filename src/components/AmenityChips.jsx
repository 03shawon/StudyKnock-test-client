export default function AmenityChips({ amenities = [], max = 3 }) {
  const visible = amenities.slice(0, max);
  const remaining = Math.max(amenities.length - visible.length, 0);

  return (
    <div className="chips">
      {visible.map((amenity) => (
        <span className="chip" key={amenity}>
          {amenity}
        </span>
      ))}
      {remaining > 0 && <span className="chip muted">+{remaining} more</span>}
    </div>
  );
}
