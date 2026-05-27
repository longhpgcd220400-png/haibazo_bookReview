import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaUserAlt, FaBook, FaStar, FaList, FaPlusCircle } from 'react-icons/fa';

const Sidebar = () => {
  return (
    <div style={{ width: '260px', background: '#0f172a', color: '#fff', height: '100vh', padding: '25px 20px', position: 'fixed', boxSizing: 'border-box' }}>
      <h2 style={{ fontSize: '19px', margin: '0 0 35px 0', borderBottom: '1px solid #334155', paddingBottom: '20px', color: '#38bdf8', textAlign: 'center', letterSpacing: '1px' }}>
        📚 HAIBAZO REVIEW
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600', color: '#64748b', fontSize: '12px', marginBottom: '10px', letterSpacing: '0.5px' }}><FaUserAlt /> AUTHORS</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <NavLink to="/authors" end className="sidebar-link"><FaList /> List</NavLink>
            <NavLink to="/authors/create" className="sidebar-link"><FaPlusCircle /> Create</NavLink>
          </div>
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600', color: '#64748b', fontSize: '12px', marginBottom: '10px', letterSpacing: '0.5px' }}><FaBook /> BOOKS</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <NavLink to="/books" end className="sidebar-link"><FaList /> List</NavLink>
            <NavLink to="/books/create" className="sidebar-link"><FaPlusCircle /> Create</NavLink>
          </div>
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600', color: '#64748b', fontSize: '12px', marginBottom: '10px', letterSpacing: '0.5px' }}><FaStar /> REVIEWS</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <NavLink to="/reviews" end className="sidebar-link"><FaList /> List</NavLink>
            <NavLink to="/reviews/create" className="sidebar-link"><FaPlusCircle /> Create</NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;