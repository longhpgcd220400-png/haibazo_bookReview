import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaEdit, FaTrashAlt } from 'react-icons/fa';

const API_URL = 'http://localhost:8080/api/reviews';

export const ReviewsList = () => {
  const [reviews, setReviews] = useState([]);
  const [books, setBooks] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [editReview, setEditReview] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [editContent, setEditContent] = useState('');
  const [editBookId, setEditBookId] = useState('');
  const [errors, setErrors] = useState({});

  const fetchData = () => {
    axios.get(`${API_URL}?page=${page}&size=5`).then(res => { setReviews(res.data.content); setTotalPages(res.data.totalPages); });
    axios.get('http://localhost:8080/api/books/all').then(res => setBooks(res.data));
  };

  useEffect(() => { fetchData(); }, [page]);

  const handleUpdate = () => {
    let errs = {};
    if (!editContent.trim()) errs.content = '* Please enter review';
    if (!editBookId) errs.book = '* Please select book';
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    axios.put(`${API_URL}/${editReview.id}`, { content: editContent, book: { id: editBookId } }).then(() => {
      setEditReview(null); setErrors({}); fetchData();
    });
  };

  return (
    <div className="card">
      <h2>Reviews &gt; List</h2>
      <table>
        <thead>
          <tr><th>No</th><th>Book</th><th>Author</th><th>Review</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {reviews.map((r, idx) => (
            <tr key={r.id}>
              <td>{page * 5 + idx + 1}</td>
              <td>{r.book?.title}</td>
              <td>{r.book?.author?.name}</td>
              <td>{r.content}</td>
              <td>
                <FaEdit style={{ color: '#0ea5e9', cursor: 'pointer', marginRight: '15px' }} onClick={() => { setEditReview(r); setEditContent(r.content); setEditBookId(r.book?.id); }} />
                <FaTrashAlt style={{ color: '#ef4444', cursor: 'pointer' }} onClick={() => setDeleteId(r.id)} />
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

      {editReview && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Update Review</h3>
            <div className="form-group">
              <label>Review</label>
              <textarea className="form-control" rows="3" value={editContent} onChange={e => setEditContent(e.target.value)} />
              {errors.content && <span className="error-text">{errors.content}</span>}
            </div>
            <div className="form-group">
              <label>Book</label>
              <select className="form-control" value={editBookId} onChange={e => setEditBookId(e.target.value)}>
                {books.map(b => <option key={b.id} value={b.id}>{b.title}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button className="btn btn-secondary" onClick={() => setEditReview(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleUpdate}>Update</button>
            </div>
          </div>
        </div>
      )}

      {deleteId && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Confirm Delete</h3>
            <p>Are you sure you want to delete this review?</p>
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

export const ReviewsCreate = () => {
  const [content, setContent] = useState('');
  const [bookId, setBookId] = useState('');
  const [books, setBooks] = useState([]);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    axios.get('http://localhost:8080/api/books/all').then(res => setBooks(res.data));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    let errs = {};
    if (!content.trim()) errs.content = '* Please enter review';
    if (!bookId) errs.book = '* Please select book';
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    axios.post(API_URL, { content, book: { id: bookId } }).then(() => {
      setContent(''); setBookId(''); setErrors({}); setSuccess(true); setTimeout(() => setSuccess(false), 2000);
    });
  };

  return (
    <div className="card">
      <h2>Reviews &gt; Create</h2>
      {success && <div style={{ color: '#22c55e', marginBottom: '15px', fontWeight: 'bold' }}>✓ Review created successfully!</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Book</label>
          <select className="form-control" value={bookId} onChange={e => setBookId(e.target.value)}>
            <option value="">-- Select Book --</option>
            {books.map(b => <option key={b.id} value={b.id}>{b.title}</option>)}
          </select>
          {errors.book && <span className="error-text">{errors.book}</span>}
        </div>
        <div className="form-group">
          <label>Review</label>
          <textarea className="form-control" rows="4" value={content} onChange={e => setContent(e.target.value)} placeholder="Enter review description" />
          {errors.content && <span className="error-text">{errors.content}</span>}
        </div>
        <button type="submit" className="btn btn-primary">Create</button>
      </form>
    </div>
  );
};