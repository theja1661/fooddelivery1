import { useState, useEffect } from 'react';
import { styles } from '../styles/styles';

const API_URL = "http://localhost:8080";

export function Orders({ userId, showMessage }) {
  const [orders, setOrders] = useState([]);
  const [orderFilter, setOrderFilter] = useState('All');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadUserOrders();
  }, [userId]);

  const loadUserOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/orders/user/${userId}`);
      if (!res.ok) throw new Error('Failed to load orders');
      const data = await res.json();
      setOrders(data);
    } catch (e) {
      showMessage('❌ Failed to load orders', 'error');
    } finally {
      setLoading(false);
    }
  };

  const getFilteredOrders = () => {
    if (orderFilter === 'All') return orders;
    return orders.filter(o => o.status === orderFilter);
  };

  return (
    <div>
      <h2>My Orders</h2>
      <div style={styles.orderFilter}>
        {['All', 'PENDING', 'PLACED', 'DELIVERED', 'CANCELLED'].map(status => (
          <button
            key={status}
            onClick={() => setOrderFilter(status)}
            style={{
              ...styles.statusBtn,
              background: orderFilter === status ? '#ff6b6b' : '#f0f0f0',
              color: orderFilter === status ? 'white' : 'black'
            }}
          >
            {status}
          </button>
        ))}
      </div>
      {getFilteredOrders().length > 0 ? (
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Total</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {getFilteredOrders().map((order) => (
              <tr key={order.id}>
                <td>#{order.id}</td>
                <td>Rs.{order.totalPrice.toFixed(2)}</td>
                <td style={styles.statusBadge}>{order.status}</td>
                <td>{new Date(order.createdAt || Date.now()).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p style={styles.emptyMessage}>No orders found</p>
      )}
    </div>
  );
}
