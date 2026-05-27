import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaEdit, FaTrashAlt } from 'react-icons/fa';

const API_URL = 'http://localhost:8080/api/authors';

export const AuthorsList = () => {
  const [authors, setAuthors] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [editAuthor, setEditAuthor] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editError, setEditError] = useState('');

  const fetchAuthors = () => {
    axios.get(`${API_URL}?page=${page}&size=5`).then(res => {
      setAuthors(res.data.content);
      setTotalPages(res.data.totalPages);
    });
  };

  useEffect(() => { fetchAuthors(); }, [page]);

  const handleUpdate = () => {
    if (!editName.trim()) { setEditError('* Please enter name'); return; }
    axios.put(`${API_URL}/${editAuthor.id}`, { name: editName }).then(() => {
      setEditAuthor(null); setEditError(''); fetchAuthors();
    });
  };

  const handleDelete = () => {
    axios.delete(`${API_URL}/${deleteId}`).then(() => { setDeleteId(null); fetchAuthors(); });
  };

  return (
    <div className="card">
      <h2>Authors &gt; List</h2>
      <table>
        <thead>
          <tr><th>No</th><th>Name</th><th>Books</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {authors.map((a, idx) => (
            <tr key={a.id}>
              <td>{page * 5 + idx + 1}</td>
              <td>{a.name}</td>
              <td>{a.bookCount || 0}</td>
              <td>
                <FaEdit style={{ color: '#0ea5e9', cursor: 'pointer', marginRight: '15px' }} onClick={() => { setEditAuthor(a); setEditName(a.name); }} />
                <FaTrashAlt style={{ color: '#ef4444', cursor: 'pointer' }} onClick={() => setDeleteId(a.id)} />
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

      {/* Edit Modal */}
      {editAuthor && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Update Author</h3>
            <div className="form-group">
              <label>Name</label>
              <input className="form-control" value={editName} onChange={e => setEditName(e.target.value)} />
              {editError && <span className="error-text">{editError}</span>}
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button className="btn btn-secondary" onClick={() => { setEditAuthor(null); setEditError(''); }}>Cancel</button>
              <button className="btn btn-primary" onClick={handleUpdate}>Update</button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Delete Modal */}
      {deleteId && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Confirm Delete</h3>
            <p>Are you sure you want to delete this author?</p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button className="btn btn-secondary" onClick={() => setDeleteId(null)}>Cancel</button>
              <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const AuthorsCreate = () => {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) { setError('* Please enter name'); return; }
    axios.post(API_URL, { name }).then(() => {
      setName(''); setError(''); setSuccess(true); setTimeout(() => setSuccess(false), 2000);
    });
  };

  return (
    <div className="card">
      <h2>Authors &gt; Create</h2>
      {success && <div style={{ color: '#22c55e', marginBottom: '15px', fontWeight: 'bold' }}>✓ Author created successfully!</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input className="form-control" value={name} onChange={e => setName(e.target.value)} placeholder="Enter author name" />
          {error && <span className="error-text">{error}</span>}
        </div>
        <button type="submit" className="btn btn-primary">Create</button>
      </form>
    </div>
  );
};