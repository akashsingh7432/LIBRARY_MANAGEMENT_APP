import React, { useState, useEffect } from 'react';
import fineService from '../services/fine.service';
import './Fines.css';

const Fines = () => {
    const [fines, setFines] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadFines();
    }, []);

    const loadFines = async () => {
        try {
            const res = await fineService.getAllFines();
            setFines(res.data);
            setLoading(false);
        } catch (error) {
            console.error('Error loading fines', error);
            setLoading(false);
        }
    };

    const handlePayment = async (id) => {
        try {
            await fineService.payFine(id);
            loadFines();
        } catch (error) {
            console.error('Error processing payment', error);
        }
    };

    return (
        <div className="fines-page">
            <div className="page-header">
                <h2>Fines Management</h2>
            </div>

            <div className="summary-cards">
                <div className="card unpaid">
                    <h3>Total Unpaid</h3>
                    <p className="amount">₹{fines.filter(f => f.status === 'Unpaid').reduce((acc, curr) => acc + curr.amount, 0)}</p>
                </div>
                <div className="card collected">
                    <h3>Total Collected</h3>
                    <p className="amount">₹{fines.filter(f => f.status === 'Paid').reduce((acc, curr) => acc + curr.amount, 0)}</p>
                </div>
            </div>

            <div className="fines-table-container">
                <table className="fines-table">
                    <thead>
                        <tr>
                            <th>Member Name</th>
                            <th>Amount</th>
                            <th>Generated On</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {fines.map(fine => (
                            <tr key={fine.id}>
                                <td>{fine.memberName}</td>
                                <td className="fine-amount">₹{fine.amount}</td>
                                <td>{fine.createdDate}</td>
                                <td>
                                    <span className={`status-badge ${fine.status.toLowerCase()}`}>
                                        {fine.status}
                                    </span>
                                </td>
                                <td>
                                    {fine.status === 'Unpaid' ? (
                                        <button className="action-btn pay-btn" onClick={() => handlePayment(fine.id)}>
                                            Mark as Paid
                                        </button>
                                    ) : (
                                        <span className="text-muted">Cleared</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Fines;
