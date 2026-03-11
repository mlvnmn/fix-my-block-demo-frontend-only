import { useState, useEffect } from 'react';
import { DEMO_ISSUES } from '../demoData';
import './IssuesList.css';

function IssuesList() {
    const [issues, setIssues] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        // Use demo data — simulates loading
        setTimeout(() => {
            setIssues(DEMO_ISSUES);
            setLoading(false);
        }, 400);
    }, []);

    const categoryEmoji = {
        pothole: '🕳️',
        streetlight: '💡',
        drainage: '💧',
        garbage: '🗑️',
        other: '❓'
    };

    const statusColors = {
        reported: { bg: 'rgba(99, 102, 241, 0.1)', color: '#6366f1', border: 'rgba(99, 102, 241, 0.3)' },
        pending: { bg: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b', border: 'rgba(245, 158, 11, 0.3)' },
        resolved: { bg: 'rgba(16, 185, 129, 0.1)', color: '#10b981', border: 'rgba(16, 185, 129, 0.3)' },
        rejected: { bg: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: 'rgba(239, 68, 68, 0.3)' }
    };

    const filteredIssues = filter === 'all'
        ? issues
        : issues.filter(issue => issue.status === filter);

    if (loading) {
        return (
            <div className="issues-loading">
                <div className="loading-spinner">⏳</div>
                <div>Loading issues...</div>
            </div>
        );
    }

    return (
        <div className="issues-container">
            <div className="issues-header">
                <h2>Community Reports</h2>
                <div className="filter-buttons">
                    <button
                        className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                        onClick={() => setFilter('all')}
                    >
                        All ({issues.length})
                    </button>
                    <button
                        className={`filter-btn ${filter === 'reported' ? 'active' : ''}`}
                        onClick={() => setFilter('reported')}
                    >
                        Reported ({issues.filter(i => i.status === 'reported').length})
                    </button>
                    <button
                        className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
                        onClick={() => setFilter('pending')}
                    >
                        Pending ({issues.filter(i => i.status === 'pending').length})
                    </button>
                    <button
                        className={`filter-btn ${filter === 'resolved' ? 'active' : ''}`}
                        onClick={() => setFilter('resolved')}
                    >
                        Resolved ({issues.filter(i => i.status === 'resolved').length})
                    </button>
                </div>
            </div>

            <div className="issues-grid">
                {filteredIssues.length === 0 ? (
                    <div className="no-issues">
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</div>
                        <div>No issues found</div>
                    </div>
                ) : (
                    filteredIssues.map((issue) => (
                        <div key={issue.id} className="issue-card">
                            <div className="issue-header">
                                <div className="issue-category">
                                    <span className="category-icon">{categoryEmoji[issue.category]}</span>
                                    <span className="category-name">{issue.category}</span>
                                </div>
                                <div
                                    className="issue-status"
                                    style={{
                                        background: statusColors[issue.status]?.bg,
                                        color: statusColors[issue.status]?.color,
                                        border: `1px solid ${statusColors[issue.status]?.border}`
                                    }}
                                >
                                    {issue.status}
                                </div>
                            </div>

                            <h3 className="issue-title">{issue.title}</h3>
                            <p className="issue-description">{issue.description}</p>

                            <div className="issue-footer">
                                <div className="issue-location">
                                    📍 {issue.latitude && issue.longitude
                                        ? `${issue.latitude.toFixed(4)}, ${issue.longitude.toFixed(4)}`
                                        : 'Location not available'}
                                </div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                                    🕒 {new Date(issue.created_at).toLocaleString()}
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default IssuesList;
