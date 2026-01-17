// pages/AllCategories.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function AllCategories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios.get('/api/categories')
      .then(res => setCategories(res.data || []))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container" style={{ padding: '80px 20px' }}>
      <h1 style={{ fontSize: '4rem', textAlign: 'center', marginBottom: '60px' }}>
        Inkwave Explore
      </h1>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '40px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {categories.map(cat => (
          <Link
            key={cat}
            to={`/category/${cat.toLowerCase()}`}
            style={{
              background: 'white',
              padding: '60px 30px',
              borderRadius: '20px',
              textAlign: 'center',
              boxShadow: '0 8px 25px rgba(0,0,0,0.05)',
              transition: 'all 0.3s ease',
              textDecoration: 'none',
              color: '#2d1b47'
            }}
            onMouseOver={e => e.currentTarget.style.transform = 'translateY(-10px)'}
            onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <h3 style={{ fontSize: '2.2rem' }}>{cat}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}