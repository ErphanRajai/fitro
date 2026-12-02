"use client";

import { useState } from "react";
import { GymMap } from "./gyms/gym-map";
import { tehranVenues } from "./gyms/tehran-venues";
import { VenueDetails } from "./gyms/venue-details";
import type { Gym } from "./gyms/directory-data";

const noPartnerGyms: Gym[] = [];

export function HomeGymMap() {
  const [selectedId, setSelectedId] = useState<string>();
  const selected = tehranVenues.find((venue) => venue.id === selectedId);

  return (
    <div className="map-discovery-preview">
      <GymMap gyms={noPartnerGyms} publicVenues={tehranVenues} selected={selected} bounds={null} onSelect={setSelectedId} />
      {selected && <VenueDetails venue={selected} />}
    </div>
  );
}
