import React, { useState, useEffect } from 'react';
import memberService from '../services/member.service';
import './Members.css';

const Members = () => {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [newMember, setNewMember] = useState({
        name: '', email: '', phone: '', studentId: '', department: ''
    });

    useEffect(() => {
        loadMembers();
    }, []);

    const loadMembers = async () => {
        try {
            const res = await memberService.getAllMembers();
            setMembers(res.data);
            setLoading(false);
        } catch (error) {
            console.error('Error loading members', error);
            setLoading(false);
        }
    };

    const handleAddSubmit = async (e) => {
        e.preventDefault();
        try {
            await memberService.createMember({ ...newMember, status: 'Active' });
            setShowModal(false);
            loadMembers();
            setNewMember({ name: '', email: '', phone: '', studentId: '', department: '' });
        } catch (err) {
            console.error('Error adding member', err);
        }
    };

    return (
        <div className="members-page">
            <div className="page-header">
                <h2>Members Management</h2>
                <button className="add-btn" onClick={() => setShowModal(true)}>+ Add New Member</button>
            </div>

            <div className="members-table-container">
                <table className="members-table">
                    <thead>
                        <tr>
                            <th>Student ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {members.map(member => (
                            <tr key={member.id}>
                                <td>{member.studentId}</td>
                                <td>{member.name}</td>
                                <td>{member.email}</td>
                                <td>
                                    <span className={`status-badge ${member.status.toLowerCase()}`}>
                                        {member.status}
                                    </span>
                                </td>
                                <td>
                                    <button className="action-btn edit-sm">Edit</button>
                                    <button className="action-btn delete-sm">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h3>Add New Member</h3>
                        <form onSubmit={handleAddSubmit} className="add-form">
                            <input type="text" placeholder="Full Name" required value={newMember.name} onChange={e => setNewMember({...newMember, name: e.target.value})} />
                            <input type="email" placeholder="Email Address" required value={newMember.email} onChange={e => setNewMember({...newMember, email: e.target.value})} />
                            <input type="text" placeholder="Phone Number" required value={newMember.phone} onChange={e => setNewMember({...newMember, phone: e.target.value})} />
                            <input type="text" placeholder="Student ID" required value={newMember.studentId} onChange={e => setNewMember({...newMember, studentId: e.target.value})} />
                            <input type="text" placeholder="Department" required value={newMember.department} onChange={e => setNewMember({...newMember, department: e.target.value})} />
                            <div className="modal-actions">
                                <button type="button" onClick={() => setShowModal(false)} className="cancel-btn">Cancel</button>
                                <button type="submit" className="save-btn">Save Member</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Members;
