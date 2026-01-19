import { useEffect, useState } from 'react';
import { styles } from '../styles/styles';

const API_URL = "http://localhost:8080";

export function Menu({ user, showMessage, onAddToCart }) {
  const [menu, setMenu] = useState([]);
  const [filteredMenu, setFilteredMenu] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadMenu();
  }, []);

  const loadMenu = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/menu`);
      if (!res.ok) throw new Error('Failed to load menu');
      const data = await res.json();
      setMenu(data);
      setFilteredMenu(data);
      
      const cats = [...new Set(data.map(item => item.category))];
      setCategories(['All', ...cats]);
    } catch (e) {
      showMessage(' Failed to load menu', 'error');
    } finally {
      setLoading(false);
    }
  };

  const filterByCategory = (category) => {
    setSelectedCategory(category);
    if (category === 'All') {
      setFilteredMenu(menu);
    } else {
      setFilteredMenu(menu.filter(item => item.category === category));
    }
  };

  const deleteMenuItem = async (itemId) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/menu/${itemId}`, {
        method: "DELETE"
      });

      if (!res.ok) throw new Error('Failed to delete menu item');
      
      showMessage(' Menu item deleted!');
      loadMenu();
    } catch (e) {
      showMessage('❌ ' + (e.message || 'Failed to delete item'), 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Menu</h2>
      <div style={styles.categoryFilter}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => filterByCategory(cat)}
            style={{
              ...styles.categoryBtn,
              background: selectedCategory === cat ? '#ff5252' : '#f0f0f0',
              color: selectedCategory === cat ? 'white' : 'black'
            }}
          >
            {cat}
          </button>
        ))}
      </div>
      <div style={styles.menuGrid}>
        {filteredMenu.length > 0 ? filteredMenu.map((item) => (
          <div key={item.id} style={styles.menuItem}>
            <h3>{item.name}</h3>
            <p style={styles.category}>{item.category}</p>
            <p style={styles.price}>Rs.{item.price.toFixed(2)}</p>
            <p style={styles.availability}>
              {item.is_available === 'yes' ? 'Available' : ' Out of Stock'}
            </p>
            
            {user.role === 'ADMIN' ? (
              <div style={styles.adminMenuActions}>
                {/* <button 
                  onClick={() => alert('Edit feature coming soon')} 
                  style={{...styles.button, background: '#007bff', marginRight: '5px'}}
                >
                    Edit
                </button> */}
                <button 
                  onClick={() => deleteMenuItem(item.id)} 
                  style={{...styles.button, background: '#dc3545'}}
                  disabled={loading}
                >
                   Delete
                </button>
              </div>
            ) : (
              <button 
                onClick={() => onAddToCart(item)} 
                style={styles.button}
                disabled={item.is_available !== 'yes'}
              >
                Add to Cart
              </button>
            )}
          </div>
        )) : <p>No items found</p>}
      </div>
    </div>
  );
}
