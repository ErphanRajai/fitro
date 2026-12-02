import { venueSports, type PublicVenue } from "./tehran-venues";

export function VenueDetails({ venue }: { venue: PublicVenue }) {
  return (
    <div className="directory-map-selection public-venue-details" aria-live="polite">
      <div>
        <strong>{venue.title}</strong>
        <p>{venueSports[venue.icon]} · {venue.address}</p>
      </div>
      <div className="public-venue-links">
        <a className="text-link" href={venue.source}>منبع اطلاعات</a>
        <a className="text-link" href={venue.locationSource}>موقعیت</a>
      </div>
    </div>
  );
}
