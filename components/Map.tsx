'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { fetchWeather } from '@/lib/fetchWeather';

type MapProps = {
  selectedTime: string; // not used in current API, but kept for structure
};

type City = {
  name: string;
  lat: number;
  lon: number;
};

const cities: City[] = [
  { name: 'Hyderabad', lat: 17.385, lon: 78.486 },
  { name: 'Mumbai', lat: 19.076, lon: 72.8777 },
  { name: 'Delhi', lat: 28.6139, lon: 77.209 },
  { name: 'Bangalore', lat: 12.9716, lon: 77.5946 },
  { name: 'Chennai', lat: 13.0827, lon: 80.2707 },
];

const Map: React.FC<MapProps> = ({ selectedTime }) => {
  return (
    <div style={{ height: '500px', width: '100%' }}>
      <MapContainer center={[20.5937, 78.9629]} zoom={5} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {cities.map((city) => (
          <CityMarker key={city.name} name={city.name} lat={city.lat} lon={city.lon} />
        ))}
      </MapContainer>
    </div>
  );
};

type CityMarkerProps = {
  name: string;
  lat: number;
  lon: number;
};

const CityMarker: React.FC<CityMarkerProps> = ({ name, lat, lon }) => {
  const [temperature, setTemperature] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWeather(lat, lon)
      .then((data) => {
        setTemperature(data.main.temp);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [lat, lon]);

  return (
    <Marker position={[lat, lon]}>
      <Popup>
        <strong>{name}</strong>
        <br />
        {loading ? 'Loading...' : temperature !== null ? `${temperature}°C` : 'No data'}
      </Popup>
    </Marker>
  );
};

export default Map;
