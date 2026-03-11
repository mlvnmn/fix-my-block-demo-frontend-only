import { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './LocationPicker.css';

// Fix for default markers not showing
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icons for different issue types
const locationIcon = L.divIcon({
    className: 'custom-marker',
    html: `<div style="
    font-size: 2.5rem;
    text-shadow: 0 0 10px rgba(0,0,0,0.5);
    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
  ">📍</div>`,
    iconSize: [40, 40],
    iconAnchor: [20, 40],
});

function LocationMarker({ position, setPosition }) {
    const map = useMapEvents({
        click(e) {
            setPosition(e.latlng);
            map.flyTo(e.latlng, map.getZoom());
        },
    });

    return position ? <Marker position={position} icon={locationIcon} /> : null;
}

function MapController({ position }) {
    const map = useMap();

    useEffect(() => {
        if (position) {
            map.flyTo(position, 15, { duration: 1.5 });
        }
    }, [position, map]);

    return null;
}

function LocationPicker({ latitude, longitude, onLocationChange }) {
    const [position, setPosition] = useState(null);
    const [loading, setLoading] = useState(true);
    const [address, setAddress] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [searching, setSearching] = useState(false);
    const [showResults, setShowResults] = useState(false);
    const searchTimeoutRef = useRef(null);

    useEffect(() => {
        if (latitude && longitude && latitude !== 0 && longitude !== 0) {
            setPosition({ lat: latitude, lng: longitude });
            setLoading(false);
        } else {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    (pos) => {
                        const newPos = {
                            lat: pos.coords.latitude,
                            lng: pos.coords.longitude,
                        };
                        setPosition(newPos);
                        onLocationChange(newPos.lat, newPos.lng);
                        setLoading(false);
                    },
                    () => {
                        const defaultPos = { lat: 28.6139, lng: 77.2090 };
                        setPosition(defaultPos);
                        setLoading(false);
                    }
                );
            } else {
                const defaultPos = { lat: 28.6139, lng: 77.2090 };
                setPosition(defaultPos);
                setLoading(false);
            }
        }
    }, []);

    useEffect(() => {
        if (position) {
            onLocationChange(position.lat, position.lng);
            fetchAddress(position.lat, position.lng);
        }
    }, [position]);

    // Search debouncing
    useEffect(() => {
        if (searchQuery.length > 2) {
            if (searchTimeoutRef.current) {
                clearTimeout(searchTimeoutRef.current);
            }

            searchTimeoutRef.current = setTimeout(() => {
                searchLocation(searchQuery);
            }, 500);
        } else {
            setSearchResults([]);
            setShowResults(false);
        }

        return () => {
            if (searchTimeoutRef.current) {
                clearTimeout(searchTimeoutRef.current);
            }
        };
    }, [searchQuery]);

    const fetchAddress = async (lat, lng) => {
        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
            );
            const data = await response.json();
            if (data.display_name) {
                setAddress(data.display_name);
            }
        } catch (err) {
            console.error('Failed to fetch address:', err);
        }
    };

    const searchLocation = async (query) => {
        setSearching(true);
        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5`
            );
            const data = await response.json();
            setSearchResults(data);
            setShowResults(data.length > 0);
        } catch (err) {
            console.error('Failed to search location:', err);
            setSearchResults([]);
        } finally {
            setSearching(false);
        }
    };

    const handleSearchResultClick = (result) => {
        const newPos = {
            lat: parseFloat(result.lat),
            lng: parseFloat(result.lon),
        };
        setPosition(newPos);
        setSearchQuery(result.display_name);
        setShowResults(false);
        setSearchResults([]);
    };

    const handleUseCurrentLocation = () => {
        if (navigator.geolocation) {
            setLoading(true);
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const newPos = {
                        lat: pos.coords.latitude,
                        lng: pos.coords.longitude,
                    };
                    setPosition(newPos);
                    setLoading(false);
                },
                (error) => {
                    console.error('Error getting location:', error);
                    setLoading(false);
                    alert('Unable to get your current location. Please click on the map to select a location.');
                }
            );
        } else {
            alert('Geolocation is not supported by your browser. Please click on the map to select a location.');
        }
    };

    if (loading) {
        return (
            <div className="location-picker-loading">
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🗺️</div>
                <div>Loading map...</div>
            </div>
        );
    }

    return (
        <div className="location-picker-container">
            {/* Search Bar */}
            <div className="location-search-container">
                <div className="search-input-wrapper">
                    <span className="search-icon">🔍</span>
                    <input
                        type="text"
                        className="location-search-input"
                        placeholder="Search for a location..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onFocus={() => searchResults.length > 0 && setShowResults(true)}
                    />
                    {searching && <span className="search-loading">⏳</span>}
                </div>

                {/* Search Results Dropdown */}
                {showResults && searchResults.length > 0 && (
                    <div className="search-results-dropdown">
                        {searchResults.map((result, index) => (
                            <div
                                key={index}
                                className="search-result-item"
                                onClick={() => handleSearchResultClick(result)}
                            >
                                <div className="result-icon">📍</div>
                                <div className="result-text">
                                    <div className="result-name">{result.display_name}</div>
                                    {result.type && (
                                        <div className="result-type">{result.type}</div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="location-picker-header">
                <div className="location-info">
                    <span className="location-label">📍 Click on map or search above</span>
                    {position && (
                        <span className="location-coords">
                            {position.lat.toFixed(6)}, {position.lng.toFixed(6)}
                        </span>
                    )}
                </div>
                <button
                    type="button"
                    onClick={handleUseCurrentLocation}
                    className="use-location-btn"
                >
                    🎯 Use My Location
                </button>
            </div>

            {address && (
                <div className="location-address">
                    <strong>Address:</strong> {address}
                </div>
            )}

            <div className="location-picker-map">
                <MapContainer
                    center={position || { lat: 28.6139, lng: 77.2090 }}
                    zoom={13}
                    style={{ height: '100%', width: '100%' }}
                    scrollWheelZoom={true}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <LocationMarker position={position} setPosition={setPosition} />
                    <MapController position={position} />
                </MapContainer>
            </div>

            <div className="location-picker-hint">
                💡 <strong>Tip:</strong> Search for an address above, use your location, or click anywhere on the map
            </div>
        </div>
    );
}

export default LocationPicker;
