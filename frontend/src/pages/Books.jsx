import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import bookService from '../services/book.service';
import './Books.css';

const Books = () => {
    const { user } = useContext(AuthContext);
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [newBook, setNewBook] = useState({
        title: '', author: '', isbn: '', category: '', publisher: '', publishedYear: '', totalCopies: 1
    });

    useEffect(() => {
        loadBooks();
    }, []);

    const loadBooks = async () => {
        try {
            const res = await bookService.getAllBooks();
            setBooks(res.data);
            setLoading(false);
        } catch (error) {
            console.error('Error loading books', error);
            setLoading(false);
        }
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (searchTerm) {
                const res = await bookService.searchBooks(searchTerm);
                setBooks(res.data);
            } else {
                loadBooks();
            }
        } catch (error) {
            console.error('Search error', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddSubmit = async (e) => {
        e.preventDefault();
        try {
            await bookService.createBook(newBook);
            setShowModal(false);
            loadBooks();
            setNewBook({ title: '', author: '', isbn: '', category: '', publisher: '', publishedYear: '', totalCopies: 1 });
        } catch (err) {
            console.error('Error adding book', err);
        }
    };

    return (
        <div className="books-page">
            <div className="page-header">
                <h2>Library Catalog</h2>
                {user?.role !== 'ROLE_MEMBER' && (
                    <button className="add-btn" onClick={() => setShowModal(true)}>+ Add New Book</button>
                )}
            </div>

            <form onSubmit={handleSearch} className="search-bar">
                <input 
                    type="text" 
                    placeholder="Search by title, author, or ISBN..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button type="submit">Search</button>
            </form>

            <div className="books-grid">
                {books.map(book => (
                    <div className="book-card" key={book.id}>
                        <div className="book-cover">
                            <div className="cover-overlay"></div>
                            <div className="cover-spine"></div>
                            <div className="cover-content">
                                <span className="cover-category">{book.category}</span>
                                <h4 className="cover-title">{book.title}</h4>
                                <span className="cover-author">{book.author}</span>
                            </div>
                        </div>
                        <div className="book-details">
                            <h3>{book.title}</h3>
                            <p className="author">by {book.author}</p>
                            <span className="category-badge">{book.category}</span>
                            
                            <div className="availability">
                                {book.availableCopies > 0 ? (
                                    <span className="status available">Available ({book.availableCopies})</span>
                                ) : (
                                    <span className="status unavailable">Out of Stock</span>
                                )}
                            </div>
                            {user?.role !== 'ROLE_MEMBER' && (
                                <div className="card-actions">
                                    <button className="action-btn edit">Edit</button>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h3>Add New Book</h3>
                        <form onSubmit={handleAddSubmit} className="add-form">
                            <input type="text" placeholder="Title" required value={newBook.title} onChange={e => setNewBook({...newBook, title: e.target.value})} />
                            <input type="text" placeholder="Author" required value={newBook.author} onChange={e => setNewBook({...newBook, author: e.target.value})} />
                            <input type="text" placeholder="ISBN" required value={newBook.isbn} onChange={e => setNewBook({...newBook, isbn: e.target.value})} />
                            <input type="text" placeholder="Category" required value={newBook.category} onChange={e => setNewBook({...newBook, category: e.target.value})} />
                            <input type="number" placeholder="Total Copies" required min="1" value={newBook.totalCopies} onChange={e => setNewBook({...newBook, totalCopies: parseInt(e.target.value)})} />
                            <div className="modal-actions">
                                <button type="button" onClick={() => setShowModal(false)} className="cancel-btn">Cancel</button>
                                <button type="submit" className="save-btn">Save Book</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Books;
