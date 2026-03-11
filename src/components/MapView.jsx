import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { DEMO_ISSUES } from '../demoData';

// Fix for default markers not showing
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icons for different issue types
const createCustomIcon = (category) => {
    const iconMap = {
        pothole: '🕳️',
        streetlight: '💡',
        drainage: '💧',
        garbage: '🗑️',
        other: '❓'
    };

    return L.divIcon({
        className: 'custom-marker',
        html: `<div style="
      font-size: 2rem;
      text-shadow: 0 0 10px rgba(0,0,0,0.5);
      filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
    ">${iconMap[category] || '📍'}</div>`,
        iconSize: [40, 40],
        iconAnchor: [20, 40],
    });
};

function MapView() {
    const [issues, setIssues] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Use demo data — simulates loading
        setTimeout(() => {
            setIssues(DEMO_ISSUES);
            setLoading(false);
        }, 500);
    }, []);

    // Default center (Delhi, India)
    const defaultCenter = [28.6139, 77.2090];

    if (loading) {
        return (
            <div style={{
                height: '500px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'var(--card-bg)',
                borderRadius: '1.5rem',
                border: '1px solid var(--glass-border)'
            }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🗺️</div>
                    <div>Loading map...</div>
                </div>
            </div>
        );
    }

    return (
        <div style={{
            height: '500px',
            borderRadius: '1.5rem',
            overflow: 'hidden',
            border: '1px solid var(--glass-border)',
            boxShadow: 'var(--shadow-lg)'
        }}>
            <MapContainer
                center={defaultCenter}
                zoom={12}
                style={{ height: '100%', width: '100%' }}
                scrollWheelZoom={true}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {issues.map((issue) => (
                    <Marker
                        key={issue.id}
                        position={[issue.latitude || defaultCenter[0], issue.longitude || defaultCenter[1]]}
                        icon={createCustomIcon(issue.category)}
                    >
                        <Popup>
                            <div style={{ minWidth: '200px' }}>
                                <h4 style={{ margin: '0 0 0.5rem 0', color: '#1e293b' }}>{issue.title}</h4>
                                <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: '#64748b' }}>{issue.description}</p>
                                <div style={{
                                    display: 'inline-block',
                                    padding: '0.25rem 0.5rem',
                                    background: issue.status === 'resolved' ? '#10b981' : issue.status === 'pending' ? '#f59e0b' : '#6366f1',
                                    color: 'white',
                                    borderRadius: '0.5rem',
                                    fontSize: '0.75rem',
                                    fontWeight: 'bold',
                                    textTransform: 'uppercase'
                                }}>
                                    {issue.status}
                                </div>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
}

export default MapView;
