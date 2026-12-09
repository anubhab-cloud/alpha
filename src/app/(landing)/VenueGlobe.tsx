"use client";

import { GeoGlobe, type GlobeLocation } from "@/components/ui/geo-globe";

const venue: GlobeLocation = {
  id: "rvitm-bengaluru",
  label: "RVITM · Bengaluru",
  lat: 12.873394170446039,
  lon: 77.57724362055745,
};

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${venue.lat}%2C${venue.lon}`;

export function VenueGlobe() {
  return (
    <GeoGlobe
      className="rf-landing-globe"
      label="Festival venue globe"
      locations={[venue]}
      connections={[]}
      defaultCenter={venue}
      value={null}
      autoRotate
      onValueChange={(id) => {
        if (id === venue.id) window.location.assign(mapsUrl);
      }}
    />
  );
}
