import { useState, useEffect } from 'react';
import { styles } from '../styles/styles';

const API_URL = "http://localhost:8080";

export function AdminPanel({ showMessage }) {
  const [menuForm, setMenuForm] = useState({ name: '', price: '', category: '', is_available: 'yes' });
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    loadAllOrders();
    loadMenu();
  }, []);

  const handleMenuFormChange = (e) => {
    setMenuForm({ ...menuForm, [e.target.name]: e.target.value });
  };

  const loadMenu = async () => {
    try {
      const res = await fetch(`${API_URL}/menu`);
      if (!res.ok) throw new Error('Failed to load menu');
      const data = await res.json();
      setMenu(data);
    } catch (e) {
      showMessage('Failed to load menu', 'error');
    }
  };

  const addMenuItem = async (e) => {
    e.preventDefault();
    if (!menuForm.name || !menuForm.price || !menuForm.category) {
      showMessage('All fields are required', 'error');
      return;
    }
    if (isNaN(menuForm.price) || parseFloat(menuForm.price) <= 0) {
      showMessage('Price must be a valid positive number', 'error');
      return;
    }

    setLoading(true);
    try {
      if (editingId) {
        const res = await fetch(`${API_URL}/menu/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: menuForm.name,
            price: parseFloat(menuForm.price),
            category: menuForm.category,
            is_available: menuForm.is_available
          })
        });

        if (!res.ok) throw new Error('Failed to update menu item');
        await res.json();
        
        showMessage('Menu item updated successfully');
        setEditingId(null);
      } else {
        const res = await fetch(`${API_URL}/menu`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: menuForm.name,
            price: parseFloat(menuForm.price),
            category: menuForm.category,
            is_available: menuForm.is_available
          })
        });

        if (!res.ok) throw new Error('Failed to add menu item');
        await res.json();
        
        showMessage('Menu item added successfully');
      }
      
      setMenuForm({ name: '', price: '', category: '', is_available: 'yes' });
      loadMenu();
    } catch (e) {
      showMessage((e.message || 'Failed to save item'), 'error');
    } finally {
      setLoading(false);
    }
  };

  const editMenuItem = (item) => {
    setMenuForm({
      name: item.name,
      price: item.price.toString(),
      category: item.category,
      is_available: item.is_available
    });
    setEditingId(item.id);
  };

  const cancelEdit = () => {
    setMenuForm({ name: '', price: '', category: '', is_available: 'yes' });
    setEditingId(null);
  };

  const deleteMenuItem = async (itemId) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/menu/${itemId}`, {
        method: "DELETE"
      });

      if (!res.ok) throw new Error('Failed to delete menu item');
      
      showMessage('Menu item deleted successfully');
      loadMenu();
    } catch (e) {
      showMessage((e.message || 'Failed to delete item'), 'error');
    } finally {
      setLoading(false);
    }
  };

  const loadAllOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/orders`);
      if (!res.ok) throw new Error('Failed to load orders');
      const data = await res.json();
      setOrders(data);
    } catch (e) {
      showMessage('Failed to load orders', 'error');
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    if (!newStatus.trim()) {
      showMessage('Status cannot be empty', 'error');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/orders/${orderId}?status=${encodeURIComponent(newStatus)}`, {
        method: "PUT"
      });

      if (!res.ok) throw new Error('Failed to update status');
      await res.json();
      
      showMessage('Order status updated successfully');
      loadAllOrders();
    } catch (e) {
      showMessage((e.message || 'Failed to update status'), 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Admin Panel</h2>
      <div style={styles.adminPanel}>
        <div style={styles.adminSection}>
          <h3>{editingId ? 'Edit Menu Item' : 'Add New Menu Item'}</h3>
          <form onSubmit={addMenuItem} style={styles.adminForm}>
            <input
              type="text"
              name="name"
              placeholder="Item name"
              value={menuForm.name}
              onChange={handleMenuFormChange}
              style={styles.input}
            />
            <input
              type="number"
              name="price"
              placeholder="Price"
              step="0.01"
              value={menuForm.price}
              onChange={handleMenuFormChange}
              style={styles.input}
            />
            <input
              type="text"
              name="category"
              placeholder="Category"
              value={menuForm.category}
              onChange={handleMenuFormChange}
              style={styles.input}
            />
            <select name="is_available" value={menuForm.is_available} onChange={handleMenuFormChange} style={styles.input}>
              <option value="yes">Available</option>
              <option value="no">Out of Stock</option>
            </select>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" style={styles.button} disabled={loading}>{editingId ? 'Update Item' : 'Add Item'}</button>
              {editingId && <button type="button" onClick={cancelEdit} style={{...styles.button, background: '#666'}} disabled={loading}>Cancel</button>}
            </div>
          </form>
        </div>

        <div style={styles.adminSection}>
          <h3>Menu Items</h3>
          {menu.length > 0 ? (
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {menu.map((item) => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>Rs.{item.price.toFixed(2)}</td>
                    <td>{item.category}</td>
                    <td>{item.is_available === 'yes' ? 'Available' : 'Out of Stock'}</td>
                    <td style={{ display: 'flex', gap: '8px' }}>
                      <button 
                        onClick={() => editMenuItem(item)} 
                        style={{...styles.button, background: '#007bff', padding: '5px 10px'}}
                        disabled={loading}
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => deleteMenuItem(item.id)} 
                        style={{...styles.button, background: '#dc3545', padding: '5px 10px'}}
                        disabled={loading}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>No menu items yet</p>
          )}
        </div>

        <div style={styles.adminSection}>
          <h3>All Orders</h3>
          {orders.length > 0 ? (
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>User ID</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>#{order.id}</td>
                    <td>{order.userId}</td>
                    <td>Rs.{order.totalPrice.toFixed(2)}</td>
                    <td>{order.status}</td>
                    <td>
                      <select 
                        defaultValue="" 
                        onChange={(e) => e.target.value && updateOrderStatus(order.id, e.target.value)}
                        style={styles.selectStatus}
                      >
                        <option value="">Change Status</option>
                        <option value="PENDING">PENDING</option>
                        <option value="PLACED">PLACED</option>
                        <option value="DELIVERED">DELIVERED</option>
                        <option value="CANCELLED">CANCELLED</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>No orders yet</p>
          )}
        </div>
      </div>
    </div>
  );
}
