import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import MapView from './components/MapView';
import IssuesList from './components/IssuesList';
import LocationPicker from './components/LocationPicker';
import { DEMO_ISSUES, DEMO_STATS } from './demoData';
import './App.css';
import './components/ModalStyles.css';

// Home Page Component
function HomePage({ setShowForm }) {
    const [reportCount, setReportCount] = useState(1240);
    const navigate = useNavigate();

    return (
        <main>
            <div className="hero">
                <h1>Better Cities,<br />Together.</h1>
                <p>Report infrastructure issues instantly. Help us build a smarter, safer, and cleaner environment for everyone.</p>

                <button className="cta-button" onClick={() => setShowForm(true)}>
                    Report an Issue
                </button>

                <div style={{ marginTop: '2rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    <span style={{ color: 'var(--accent-color)', fontWeight: 'bold' }}>{reportCount}</span> issues resolved this month
                </div>
            </div>

            <div className="features-grid">
                <div className="card" onClick={() => setShowForm(true)} style={{ cursor: 'pointer' }}>
                    <h3>📸 Snap & Report</h3>
                    <p>Spot a pothole or broken light? Take a photo, add a description, and we'll handle the rest. AI validates every report.</p>
                </div>
                <div className="card" onClick={() => navigate('/map')} style={{ cursor: 'pointer' }}>
                    <h3>📍 Live Tracking</h3>
                    <p>Watch your reports get resolved in real-time on our city map. Transparency at its best.</p>
                    <div className="status-badge">Live System Active</div>
                </div>
                <div className="card" onClick={() => navigate('/issues')} style={{ cursor: 'pointer' }}>
                    <h3>🤖 AI Powered</h3>
                    <p>Our intelligent system filters fake reports and prioritizes urgent issues automatically.</p>
                </div>
            </div>
        </main>
    );
}

// Admin Dashboard Component (Demo Mode)
function AdminDashboard({ token, setToken, theme, toggleTheme }) {
    const [issues, setIssues] = useState([]);
    const [stats, setStats] = useState({ total: 0, resolved: 0, pending: 0 });

    useEffect(() => {
        if (token) {
            // Use demo data
            setIssues(DEMO_ISSUES);
            setStats({
                total: DEMO_STATS.total_issues,
                resolved: DEMO_STATS.resolved,
                pending: DEMO_STATS.pending
            });
        }
    }, [token]);

    const updateStatus = (issueId, newStatus) => {
        setIssues(prev => prev.map(issue =>
            issue.id === issueId ? { ...issue, status: newStatus } : issue
        ));
        // Update stats
        const updated = issues.map(i => i.id === issueId ? { ...i, status: newStatus } : i);
        setStats({
            total: updated.length,
            resolved: updated.filter(i => i.status === 'resolved').length,
            pending: updated.filter(i => i.status === 'pending' || i.status === 'reported').length
        });
    };

    return (
        <div className="app-container">
            <header className="header">
                <div className="logo">Fix My Block <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>ADMIN</span></div>
                <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    <button
                        onClick={toggleTheme}
                        style={{
                            padding: '0.5rem',
                            background: 'transparent',
                            border: '2px solid var(--glass-border)',
                            borderRadius: '50%',
                            width: '42px',
                            height: '42px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.3rem',
                            transition: 'all 0.3s ease',
                            cursor: 'pointer',
                            color: 'var(--text-primary)'
                        }}
                        title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                    >
                        {theme === 'light' ? '🌙' : '☀️'}
                    </button>
                    <button
                        className="cta-button"
                        onClick={() => setToken(null)}
                        style={{
                            padding: '0.5rem 1.5rem',
                            background: 'transparent',
                            border: '2px solid var(--glass-border)',
                            color: 'var(--text-primary)',
                            fontSize: '0.95rem',
                            fontWeight: '600'
                        }}
                    >
                        Logout
                    </button>
                </nav>
            </header>

            {/* Stats Dashboard */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--accent-color)' }}>{stats.total}</div>
                    <div style={{ color: 'var(--text-secondary)', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '0.1em' }}>Total Issues</div>
                </div>
                <div className="card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#f59e0b' }}>{stats.pending}</div>
                    <div style={{ color: 'var(--text-secondary)', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '0.1em' }}>Pending</div>
                </div>
                <div className="card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#10b981' }}>{stats.resolved}</div>
                    <div style={{ color: 'var(--text-secondary)', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '0.1em' }}>Resolved</div>
                </div>
            </div>

            <h2>Issue Dashboard</h2>
            <div style={{ display: 'grid', gap: '1rem', marginTop: '2rem' }}>
                {issues.map(issue => (
                    <div key={issue.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                        {/* Issue Details */}
                        <div style={{ flex: 1, minWidth: '250px' }}>
                            <h3 style={{ marginBottom: '0.5rem' }}>{issue.title} <span className="status-badge" style={{ fontSize: '0.7rem' }}>{issue.status}</span></h3>
                            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{issue.description}</p>
                            <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Category: {issue.category}</p>
                            <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                                📍 {issue.latitude.toFixed(6)}, {issue.longitude.toFixed(6)}
                            </p>
                            <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                                🕒 {new Date(issue.created_at).toLocaleString()}
                            </p>
                        </div>

                        {/* Action Buttons */}
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                            <button onClick={() => updateStatus(issue.id, 'resolved')} style={{ background: 'var(--success)', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.5rem', color: 'white', fontWeight: 'bold', cursor: 'pointer' }}>Resolve</button>
                            <button onClick={() => updateStatus(issue.id, 'pending')} style={{ background: 'var(--accent-color)', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.5rem', color: 'white', fontWeight: 'bold', cursor: 'pointer' }}>Pending</button>
                            <button onClick={() => updateStatus(issue.id, 'rejected')} style={{ background: 'var(--error)', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.5rem', color: 'white', fontWeight: 'bold', cursor: 'pointer' }}>Reject</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function App() {
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        latitude: 0,
        longitude: 0,
        category: 'pothole'
    });
    const [token, setToken] = useState(null);
    const [showLogin, setShowLogin] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [loginData, setLoginData] = useState({ username: '', password: '' });
    const [status, setStatus] = useState('');
    const [aiAnalysis, setAiAnalysis] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);
    const [imageError, setImageError] = useState('');
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem('theme') || 'light';
    });

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
    };

    // Demo mode login — accepts admin/admin123
    const handleLogin = async (e) => {
        e.preventDefault();
        setStatus('');

        if (loginData.username === 'admin' && loginData.password === 'admin123') {
            setToken('demo-token');
            setShowLogin(false);
            setStatus('');
        } else {
            setStatus('Invalid credentials. Try admin / admin123');
        }
    };

    // Demo mode image validation — simulates AI analysis
    const handleImageSelect = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setSelectedFile(file);
        setAiAnalysis(null);
        setImageError('');
        setStatus('Analyzing image with AI...');

        // Simulate AI processing delay
        await new Promise(resolve => setTimeout(resolve, 1200));

        // Simulate blur detection — files smaller than 5KB are "blurry" for demo
        if (file.size < 5000) {
            setImageError('Image is blurred! Please upload a new, clear image.');
            setSelectedFile(null);
            setStatus('');
            e.target.value = '';
            return;
        }

        // Simulate successful AI analysis
        const categories = ['pothole', 'streetlight', 'drainage', 'garbage'];
        const suggestion = categories[Math.floor(Math.random() * categories.length)];
        const severity = Math.floor(Math.random() * 5) + 5;

        setAiAnalysis({
            suggestion,
            severity,
            message: 'Image is valid',
            image_hash: 'demo_' + Date.now(),
            saved_image: null
        });

        setFormData(prev => ({ ...prev, category: suggestion }));
        setStatus(`AI suggests this is a "${suggestion}". (Severity: ${severity}/10)`);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('Submitting...');

        // Simulate submission delay
        await new Promise(resolve => setTimeout(resolve, 800));

        setStatus('Report submitted successfully! Thank you. 🎉');
        setTimeout(() => {
            setShowForm(false);
            setFormData({ ...formData, title: '', description: '' });
            setSelectedFile(null);
            setAiAnalysis(null);
            setStatus('');
        }, 1500);
    };

    if (token) {
        return <AdminDashboard token={token} setToken={setToken} theme={theme} toggleTheme={toggleTheme} />;
    }

    return (
        <Router>
            <div className="app-container">
                <Navigation theme={theme} toggleTheme={toggleTheme} setShowLogin={setShowLogin} />

                {/* Login Modal */}
                {showLogin && (
                    <LoginModal
                        loginData={loginData}
                        setLoginData={setLoginData}
                        handleLogin={handleLogin}
                        showPassword={showPassword}
                        setShowPassword={setShowPassword}
                        status={status}
                        setShowLogin={setShowLogin}
                    />
                )}

                {/* Report Form Modal */}
                {showForm && (
                    <ReportFormModal
                        formData={formData}
                        setFormData={setFormData}
                        handleSubmit={handleSubmit}
                        handleImageSelect={handleImageSelect}
                        selectedFile={selectedFile}
                        aiAnalysis={aiAnalysis}
                        imageError={imageError}
                        status={status}
                        setShowForm={setShowForm}
                    />
                )}

                <Routes>
                    <Route path="/" element={<HomePage setShowForm={setShowForm} />} />
                    <Route path="/map" element={<MapViewPage />} />
                    <Route path="/issues" element={<IssuesListPage />} />
                </Routes>
            </div>
        </Router>
    );
}

// Navigation Component
function Navigation({ theme, toggleTheme, setShowLogin }) {
    const location = useLocation();

    return (
        <header className="header">
            <Link to="/" style={{ textDecoration: 'none' }}>
                <div className="logo">Fix My Block</div>
            </Link>
            <nav style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <Link to="/" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: location.pathname === '/' ? 'bold' : 'normal' }}>Home</Link>
                <Link to="/map" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: location.pathname === '/map' ? 'bold' : 'normal' }}>Map</Link>
                <Link to="/issues" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: location.pathname === '/issues' ? 'bold' : 'normal' }}>Issues</Link>
                <button
                    onClick={toggleTheme}
                    style={{
                        padding: '0.5rem',
                        background: 'transparent',
                        border: '2px solid var(--glass-border)',
                        borderRadius: '50%',
                        width: '42px',
                        height: '42px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.3rem',
                        transition: 'all 0.3s ease',
                        cursor: 'pointer'
                    }}
                    title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                >
                    {theme === 'light' ? '🌙' : '☀️'}
                </button>
                <button
                    onClick={() => setShowLogin(true)}
                    style={{
                        padding: '0.5rem',
                        background: 'transparent',
                        border: '2px solid var(--glass-border)',
                        borderRadius: '50%',
                        width: '42px',
                        height: '42px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.3rem',
                        transition: 'all 0.3s ease',
                        cursor: 'pointer',
                        color: 'var(--text-primary)'
                    }}
                    title="Admin Login"
                >
                    👤
                </button>
            </nav>
        </header>
    );
}

// Login Modal Component
function LoginModal({ loginData, setLoginData, handleLogin, showPassword, setShowPassword, status, setShowLogin }) {
    return (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(5px)', padding: '1rem' }}>
            <div className="card" style={{ width: '100%', maxWidth: '400px', margin: '0 auto' }}>
                <h3>Admin Portal</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '-0.5rem', marginBottom: '1rem' }}>Demo: admin / admin123</p>
                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <input
                        type="text"
                        placeholder="Username (admin)"
                        value={loginData.username}
                        onChange={e => setLoginData({ ...loginData, username: e.target.value })}
                        className="form-input"
                    />
                    <div style={{ position: 'relative' }}>
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Password (admin123)"
                            value={loginData.password}
                            onChange={e => setLoginData({ ...loginData, password: e.target.value })}
                            className="form-input"
                            style={{ paddingRight: '2.5rem' }}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            style={{
                                position: 'absolute',
                                right: '0.5rem',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                background: 'transparent',
                                border: 'none',
                                color: '#64748b',
                                fontSize: '1.2rem',
                                cursor: 'pointer',
                                padding: 0
                            }}
                        >
                            {showPassword ? '👁️' : '🙈'}
                        </button>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <button type="button" onClick={() => setShowLogin(false)} style={{ background: 'transparent', color: '#64748b', border: 'none', cursor: 'pointer' }}>Cancel</button>
                        <button type="submit" className="cta-button">Login</button>
                    </div>
                    {status && <p style={{ color: 'var(--error)', textAlign: 'center' }}>{status}</p>}
                </form>
            </div>
        </div>
    );
}

// Report Form Modal Component
function ReportFormModal({ formData, setFormData, handleSubmit, handleImageSelect, selectedFile, aiAnalysis, imageError, status, setShowForm }) {
    return (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
            <div className="modal-container" onClick={(e) => e.stopPropagation()}>
                {/* Close Button */}
                <button
                    className="modal-close-btn"
                    onClick={() => setShowForm(false)}
                    aria-label="Close"
                >
                    ×
                </button>

                {/* Modal Header */}
                <div className="modal-header">
                    <h3>📝 New Report</h3>
                    <p>Help us fix your neighborhood</p>
                </div>

                {/* Modal Body - Scrollable */}
                <div className="modal-body">
                    <form id="report-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Issue Title</label>
                            <input
                                className="form-input"
                                type="text"
                                value={formData.title}
                                onChange={e => setFormData({ ...formData, title: e.target.value })}
                                placeholder="e.g. Large pothole on Main St."
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Category</label>
                            <select
                                className="form-select"
                                value={formData.category}
                                onChange={e => setFormData({ ...formData, category: e.target.value })}
                            >
                                <option value="pothole">🕳️ Pothole</option>
                                <option value="streetlight">💡 Streetlight</option>
                                <option value="drainage">💧 Drainage</option>
                                <option value="garbage">🗑️ Garbage</option>
                                <option value="other">❓ Other</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Description</label>
                            <textarea
                                className="form-textarea"
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                                placeholder="Describe the issue in detail..."
                                required
                                rows="4"
                            />
                        </div>

                        <div className="section-divider"></div>

                        <div className="form-group">
                            <label className="form-label">Upload Evidence</label>
                            <div className="file-upload-wrapper">
                                <label className="file-input-custom">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageSelect}
                                        style={{ display: 'none' }}
                                    />
                                    <div style={{ pointerEvents: 'none' }}>
                                        <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '0.5rem', filter: 'drop-shadow(0 0 10px rgba(99,102,241,0.5))' }}>☁️</span>
                                        <span style={{ display: 'block', fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.25rem' }}>
                                            {selectedFile ? 'Image Selected' : 'Upload Evidence'}
                                        </span>
                                        <span style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                            {selectedFile ? selectedFile.name : 'Click to select a photo to analyze'}
                                        </span>
                                    </div>
                                </label>
                            </div>
                            {/* Blurry / Invalid Image Error */}
                            {imageError && (
                                <div style={{
                                    marginTop: '1rem',
                                    padding: '1rem 1.25rem',
                                    background: 'rgba(239, 68, 68, 0.1)',
                                    borderRadius: '0.75rem',
                                    border: '2px solid rgba(239, 68, 68, 0.4)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    animation: 'shake 0.4s ease-in-out'
                                }}>
                                    <span style={{ fontSize: '1.75rem', flexShrink: 0 }}>⚠️</span>
                                    <div>
                                        <div style={{ fontWeight: 'bold', color: '#ef4444', fontSize: '1rem', marginBottom: '0.25rem' }}>
                                            Image Rejected
                                        </div>
                                        <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                            {imageError}
                                        </div>
                                    </div>
                                </div>
                            )}
                            {aiAnalysis && (
                                <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '0.75rem', border: '1px solid rgba(99, 102, 241, 0.3)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                                    <div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.25rem' }}>AI Analysis</div>
                                        <div style={{ fontWeight: 'bold', color: 'var(--accent-color)', fontSize: '1.1rem' }}>{aiAnalysis.suggestion.toUpperCase()} detected</div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Severity</div>
                                        <div style={{ fontSize: '1.75rem', fontWeight: 'bold', color: aiAnalysis.severity > 7 ? '#ef4444' : aiAnalysis.severity > 4 ? '#f59e0b' : '#10b981' }}>
                                            {aiAnalysis.severity}/10
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="section-divider"></div>

                        <div className="form-group">
                            <label className="form-label">📍 Issue Location</label>
                            <LocationPicker
                                latitude={formData.latitude}
                                longitude={formData.longitude}
                                onLocationChange={(lat, lng) => {
                                    setFormData({ ...formData, latitude: lat, longitude: lng });
                                }}
                            />
                        </div>

                        {status && (
                            <div className={`status-message ${status.includes('Success') || status.includes('successfully') ? 'success' : status.includes('Error') || status.includes('Failed') ? 'error' : 'info'}`}>
                                {status}
                            </div>
                        )}
                    </form>
                </div>

                {/* Modal Footer */}
                <div className="modal-footer">
                    <button type="button" onClick={() => setShowForm(false)}>
                        Cancel
                    </button>
                    <button type="submit" form="report-form" className="cta-button">
                        Submit Report
                    </button>
                </div>
            </div>
        </div>
    );
}

// Map View Page
function MapViewPage() {
    return (
        <main style={{ padding: '2rem 0' }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Live Map</h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                    Track all reported issues in real-time
                </p>
            </div>
            <MapView />
        </main>
    );
}

// Issues List Page
function IssuesListPage() {
    return <IssuesList />;
}

export default App;
