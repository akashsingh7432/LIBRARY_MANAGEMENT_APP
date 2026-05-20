import React, { useContext, useEffect } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Layout.css';

const Layout = () => {
    const { user, loading, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (!loading && !user) {
            navigate('/login');
        }
    }, [user, loading, navigate]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '1.2rem' }}>
                Loading...
            </div>
        );
    }

    if (!user) {
        return null;
    }

    return (
        <div className="layout-container">
            <aside className="sidebar">
                <div className="sidebar-header">
                    <h2>LibraryApp</h2>
                </div>
                <nav className="sidebar-nav">
                    <ul>
                        <li><NavLink to="/dashboard">Dashboard</NavLink></li>
                        <li><NavLink to="/books">Books Catalog</NavLink></li>
                        {user?.role !== 'ROLE_MEMBER' && (
                            <>
                                <li><NavLink to="/members">Members</NavLink></li>
                                <li><NavLink to="/issues">Circulation</NavLink></li>
                                <li><NavLink to="/fines">Fines</NavLink></li>
                            </>
                        )}
                    </ul>
                </nav>
                <div className="sidebar-footer">
                    <div className="user-info">
                        <div className="avatar">{user?.username?.charAt(0).toUpperCase()}</div>
                        <div>
                            <p className="username">{user?.username}</p>
                            <p className="role">{user?.role?.replace('ROLE_', '')}</p>
                        </div>
                    </div>
                    <button className="logout-btn" onClick={handleLogout}>Logout</button>
                </div>
            </aside>
            
            <main className="main-content">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
