import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import issueService from '../services/issue.service';
import './Issues.css';

const Issues = () => {
    const { user } = useContext(AuthContext);
    const [issues, setIssues] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [newIssue, setNewIssue] = useState({ bookId: '', memberId: '' });

    useEffect(() => {
        loadIssues();
    }, []);

    const loadIssues = async () => {
        try {
            const res = await issueService.getAllIssues();
            setIssues(res.data);
            setLoading(false);
        } catch (error) {
            console.error('Error loading issues', error);
            setLoading(false);
        }
    };

    const handleIssueSubmit = async (e) => {
        e.preventDefault();
        try {
            await issueService.issueBook(newIssue);
            setShowModal(false);
            loadIssues();
            setNewIssue({ bookId: '', memberId: '' });
        } catch (err) {
            console.error('Error issuing book', err);
            alert(err.response?.data || 'Failed to issue book');
        }
    };

    const handleReturn = async (id) => {
        try {
            await issueService.returnBook(id);
            loadIssues();
        } catch (error) {
            console.error('Error returning book', error);
        }
    };

    return (
        <div className="issues-page">
            <div className="page-header">
                <h2>Circulation Management</h2>
                {user?.role !== 'ROLE_MEMBER' && (
                    <button className="add-btn" onClick={() => setShowModal(true)}>+ Issue Book</button>
                )}
            </div>

            <div className="issues-table-container">
                <table className="issues-table">
                    <thead>
                        <tr>
                            <th>Book Title</th>
                            <th>Member</th>
                            <th>Issue Date</th>
                            <th>Due Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {issues.map(issue => (
                            <tr key={issue.id}>
                                <td>{issue.bookTitle}</td>
                                <td>{issue.memberName}</td>
                                <td>{issue.issueDate}</td>
                                <td>{issue.dueDate}</td>
                                <td>
                                    <span className={`status-badge ${issue.status.toLowerCase()}`}>
                                        {issue.status}
                                    </span>
                                </td>
                                <td>
                                    {issue.status === 'Issued' ? (
                                        <button className="action-btn return-btn" onClick={() => handleReturn(issue.id)}>
                                            Return Book
                                        </button>
                                    ) : (
                                        <span className="text-muted">No Action</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h3>Issue Book</h3>
                        <form onSubmit={handleIssueSubmit} className="add-form">
                            <input type="text" placeholder="Book ID" required value={newIssue.bookId} onChange={e => setNewIssue({...newIssue, bookId: e.target.value})} />
                            <input type="text" placeholder="Member ID" required value={newIssue.memberId} onChange={e => setNewIssue({...newIssue, memberId: e.target.value})} />
                            <div className="modal-actions">
                                <button type="button" onClick={() => setShowModal(false)} className="cancel-btn">Cancel</button>
                                <button type="submit" className="save-btn">Issue Book</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Issues;
