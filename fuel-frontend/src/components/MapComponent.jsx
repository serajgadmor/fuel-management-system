import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon issue with Webpack
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

const MapComponent = ({ locations, center, zoom }) => {
    // Default center if not provided
    const mapCenter = center || [24.7136, 46.6753]; // Default to Riyadh, Saudi Arabia
    const mapZoom = zoom || 6; // Default zoom level

    // Ensure locations is an array before mapping
    if (!Array.isArray(locations) || locations.length === 0) {
        return null; // Or return a loading indicator/message
    }

    return (
        <MapContainer center={mapCenter} zoom={mapZoom} style={{ height: '400px', width: '100%' }}>
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
            />
            {locations.map((loc, index) => (
                loc.latitude && loc.longitude && (
                    <Marker key={index} position={[loc.latitude, loc.longitude]}>
                        <Popup>
                            {loc.name || loc.plate_number || 'Location'}
                            {loc.address && <br />}{loc.address}
                            {loc.current_fuel_volume && <br />}{`Fuel: ${loc.current_fuel_volume} L`}
                        </Popup>
                    </Marker>
                )
            ))}
        </MapContainer>
    );
};

export default MapComponent;


