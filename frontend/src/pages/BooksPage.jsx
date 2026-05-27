import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaEdit, FaTrashAlt } from 'react-icons/fa';

const API_URL = 'http://localhost:8080/api/books';

export const BooksList = () => {
  const [books, setBooks] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [editBook, setEditBook] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editAuthorId, setEditAuthorId] = useState('');
  const [errors, setErrors] = useState({});

  const fetchData = () => {
    axios.get(`${API_URL}?page=${page}&size=5`).then(res => {
      setBooks(res.data.content); setTotalPages(res.data.totalPages);
    });
    axios.get('http://localhost:8080/api/books/all').then(() => {
      axios.get('http://localhost:8080/api/authors?size=100').then(res => setAuthors(res.data.content));
    });
  };

  useEffect(() => { fetchData(); }, [page]);

  const handleUpdate = () => {
    let errs = {};
    if (!editTitle.trim()) errs.title = '* Please enter name';
    if (!editAuthorId) errs.author = '* Please select author';
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    axios.put(`${API_URL}/${editBook.id}`, { title: editTitle, author: { id: editAuthorId } }).then(() => {
      setEditBook(null); setErrors({}); fetchData();
    });
  };

  return (
    <div className="card">
      <h2>Books &gt; List</h2>
      <table>
        <thead>
          <tr><th>No</th><th>Title</th><th>Author</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {books.map((b, idx) => (
            <tr key={b.id}>
              <td>{page * 5 + idx + 1}</td>
              <td>{b.title}</td>
              <td>{b.author?.name}</td>
              <td>
                <FaEdit style={{ color: '#0ea5e9', cursor: 'pointer', marginRight: '15px' }} onClick={() => { setEditBook(b); setEditTitle(b.title); setEditAuthorId(b.author?.id); }} />
                <FaTrashAlt style={{ color: '#ef4444', cursor: 'pointer' }} onClick={() => setDeleteId(b.id)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => (
          <button key={i} className={`page-btn ${page === i ? 'active' : ''}`} onClick={() => setPage(i)}>{i + 1}</button>
        ))}
      </div>

      {editBook && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Update Book</h3>
            <div className="form-group">
              <label>Title</label>
              <input className="form-control" value={editTitle} onChange={e => setEditTitle(e.target.value)} />
              {errors.title && <span className="error-text">{errors.title}</span>}
            </div>
            <div className="form-group">
              <label>Author</label>
              <select className="form-control" value={editAuthorId} onChange={e => setEditAuthorId(e.target.value)}>
                {authors.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button className="btn btn-secondary" onClick={() => setEditBook(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleUpdate}>Update</button>
            </div>
          </div>
        </div>
      )}

      {deleteId && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Confirm Delete</h3>
            <p>Are you sure you want to delete this book?</p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button className="btn btn-secondary" onClick={() => setDeleteId(null)}>Cancel</button>
              <button className="btn btn-danger" onClick={() => axios.delete(`${API_URL}/${deleteId}`).then(() => { setDeleteId(null); fetchData(); })}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const BooksCreate = () => {
  const [title, setTitle] = useState('');
  const [authorId, setAuthorId] = useState('');
  const [authors, setAuthors] = useState([]);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    axios.get('http://localhost:8080/api/authors?size=100').then(res => setAuthors(res.data.content));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    let errs = {};
    if (!title.trim()) errs.title = '* Please enter name';
    if (!authorId) errs.author = '* Please select author';
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    axios.post(API_URL, { title, author: { id: authorId } }).then(() => {
      setTitle(''); setAuthorId(''); setErrors({}); setSuccess(true); setTimeout(() => setSuccess(false), 2000);
    });
  };

  return (
    <div className="card">
      <h2>Books &gt; Create</h2>
      {success && <div style={{ color: '#22c55e', marginBottom: '15px', fontWeight: 'bold' }}>✓ Book created successfully!</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title</label>
          <input className="form-control" value={title} onChange={e => setTitle(e.target.value)} placeholder="Enter book title" />
          {errors.title && <span className="error-text">{errors.title}</span>}
        </div>
        <div className="form-group">
          <label>Author</label>
          <select className="form-control" value={authorId} onChange={e => setAuthorId(e.target.value)}>
            <option value="">-- Select Author --</option>
            {authors.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
          </select>
          {errors.author && <span className="error-text">{errors.author}</span>}
        </div>
        <button type="submit" className="btn btn-primary">Create</button>
      </form>
    </div>
  );
};