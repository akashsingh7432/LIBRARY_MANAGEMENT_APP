import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import dashboardService from '../services/dashboard.service';
import './Dashboard.css';

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalBooks: 0,
        totalMembers: 0,
        booksIssued: 0,
        totalFinesCollected: 0
    });
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const recentActivities = [
        { id: 1, type: 'issue', text: 'Member "Amit Kumar" checked out "Design Patterns"', time: '2 hours ago', icon: '🔄' },
        { id: 2, type: 'member', text: 'New member account created: "Priya Sharma"', time: '5 hours ago', icon: '👤' },
        { id: 3, type: 'fine', text: 'Fine of ₹50 cleared for "Rohan Verma"', time: '1 day ago', icon: '💰' },
        { id: 4, type: 'book', text: 'Added 5 new copies of "Clean Code"', time: '2 days ago', icon: '📚' }
    ];

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {
        try {
            const res = await dashboardService.getStats();
            setStats(res.data);
            setLoading(false);
        } catch (error) {
            console.error('Error loading dashboard stats', error);
            setLoading(false);
        }
    };

    return (
        <div className="dashboard-page">
            <div className="page-header">
                <h2>Dashboard Overview</h2>
            </div>

            <div className="stats-grid">
                <div className="stat-card primary">
                    <div className="stat-glow"></div>
                    <div className="stat-icon-wrapper">📚</div>
                    <div className="stat-content">
                        <span className="stat-title">Total Books</span>
                        <p className="stat-value">{stats.totalBooks}</p>
                    </div>
                </div>
                
                <div className="stat-card success">
                    <div className="stat-glow"></div>
                    <div className="stat-icon-wrapper">👥</div>
                    <div className="stat-content">
                        <span className="stat-title">Active Members</span>
                        <p className="stat-value">{stats.totalMembers}</p>
                    </div>
                </div>
                
                <div className="stat-card warning">
                    <div className="stat-glow"></div>
                    <div className="stat-icon-wrapper">🔄</div>
                    <div className="stat-content">
                        <span className="stat-title">Books Issued</span>
                        <p className="stat-value">{stats.booksIssued}</p>
                    </div>
                </div>
                
                <div className="stat-card danger">
                    <div className="stat-glow"></div>
                    <div className="stat-icon-wrapper">💰</div>
                    <div className="stat-content">
                        <span className="stat-title">Fines Collected</span>
                        <p className="stat-value">₹{stats.totalFinesCollected}</p>
                    </div>
                </div>
            </div>

            <div className="dashboard-widgets">
                <div className="widget activity-widget">
                    <h3>Recent Activity</h3>
                    <div className="activity-timeline">
                        {recentActivities.map(activity => (
                            <div className="timeline-item" key={activity.id}>
                                <div className={`timeline-icon ${activity.type}`}>
                                    {activity.icon}
                                </div>
                                <div className="timeline-info">
                                    <p className="timeline-text">{activity.text}</p>
                                    <span className="timeline-time">{activity.time}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                
                <div className="widget actions-widget">
                    <h3>Quick Actions</h3>
                    <div className="quick-actions">
                        <button className="q-btn btn-issue" onClick={() => navigate('/issues')}>
                            <span className="q-icon">🔄</span>
                            <div className="q-info">
                                <span className="q-title">Issue Book</span>
                                <span className="q-desc">Lend a book to a member</span>
                            </div>
                        </button>
                        <button className="q-btn btn-member" onClick={() => navigate('/members')}>
                            <span className="q-icon">👤</span>
                            <div className="q-info">
                                <span className="q-title">Add Member</span>
                                <span className="q-desc">Register a new reader</span>
                            </div>
                        </button>
                        <button className="q-btn btn-fine" onClick={() => navigate('/fines')}>
                            <span className="q-icon">💰</span>
                            <div className="q-info">
                                <span className="q-title">Collect Fine</span>
                                <span className="q-desc">Process fine payments</span>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
