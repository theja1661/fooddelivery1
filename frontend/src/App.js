import './App.css';
import { useState, useEffect } from 'react';
import { Auth } from './components/Auth';
import { Menu } from './components/Menu';
import { Cart } from './components/Cart';
import { Orders } from './components/Orders';
import { AdminPanel } from './components/AdminPanel';
import { styles } from './styles/styles';

const API_URL = "http://localhost:8080";

function App() {
  const [page, setPage] = useState('login');
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);
  const [cart, setCart] = useState([]);

  const showMessage = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 4000);
  };

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    setPage('menu');
  };

  const logout = () => {
    setUser(null);
    setCart([]);
    setPage('login');
    localStorage.removeItem("user");
    showMessage(' Logged out');
  };

  const addToCart = (item) => {
    const existingItem = cart.find(c => c.id === item.id);
    
    if (existingItem) {
      setCart(cart.map(c => 
        c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
    showMessage(` ${item.name} added to cart!`);
  };

  const updateCartQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
    } else {
      setCart(cart.map(c => c.id === itemId ? { ...c, quantity } : c));
    }
  };

  const removeFromCart = (itemId) => {
    const item = cart.find(c => c.id === itemId);
    setCart(cart.filter(c => c.id !== itemId));
    showMessage(`❌ ${item.name} removed from cart`);
  };

  const getCartItemCount = () => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  };

  const placeOrder = async () => {
    if (cart.length === 0) {
      showMessage('Cart is empty!', 'error');
      return;
    }

    const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);

    setLoading(true);
    try {
      const orderItems = cart.map(item => ({
        menuId: item.id,
        name: item.name,
        quantity: item.quantity,
        price: item.price
      }));

      const res = await fetch(`${API_URL}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          totalPrice: parseFloat(cartTotal),
          items: orderItems
        })
      });

      if (!res.ok) throw new Error('Failed to place order');
      await res.json();
      
      showMessage(' Order placed successfully!');
      setCart([]);
      setPage('orders');
    } catch (e) {
      showMessage('❌ ' + (e.message || 'Failed to place order'), 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        setUser(parsed);
        setPage('menu');
      } catch (e) {
        localStorage.removeItem("user");
      }
    }
  }, []);

  return (
    <div className="App">
      <div style={styles.header}>
        <h1> Food Delivery Pro</h1>
        {user && <p style={styles.welcome}>Welcome, <strong>{user.name}</strong>!</p>}
      </div>

      {message.text && <div style={{...styles.message, background: message.type === 'error' ? '#f8d7da' : '#d4edda'}}>
        {message.text}
      </div>}

      {loading && <div style={styles.loader}>Loading...</div>}

      {!user ? (
        <Auth onLoginSuccess={handleLoginSuccess} showMessage={showMessage} />
      ) : (
        <div style={styles.container}>
          <div style={styles.nav}>
            <button onClick={() => setPage('menu')} style={{...styles.navBtn, background: page === 'menu' ? '#ff5252' : '#ff6b6b'}}>
               Menu
            </button>
            
            {user.role !== 'ADMIN' && (
              <>
                <button onClick={() => setPage('cart')} style={{...styles.navBtn, background: page === 'cart' ? '#ff5252' : '#ff6b6b'}}>
                   Cart ({getCartItemCount()})
                </button>
                <button onClick={() => setPage('orders')} style={{...styles.navBtn, background: page === 'orders' ? '#ff5252' : '#ff6b6b'}}>
                   Orders
                </button>
              </>
            )}
            
            {user.role === 'ADMIN' && (
              <button onClick={() => setPage('admin')} style={{...styles.navBtn, background: page === 'admin' ? '#ff5252' : '#ff6b6b'}}>
                 Admin
              </button>
            )}
            
            <button onClick={logout} style={{...styles.navBtn, background: '#666', marginLeft: 'auto'}}>Logout</button>
    </div>

          {page === 'menu' && <Menu user={user} showMessage={showMessage} onAddToCart={addToCart} />}
          {page === 'cart' && user.role !== 'ADMIN' && <Cart cart={cart} onUpdateQuantity={updateCartQuantity} onRemoveItem={removeFromCart} onPlaceOrder={placeOrder} loading={loading} />}
          {page === 'orders' && user.role !== 'ADMIN' && <Orders userId={user.id} showMessage={showMessage} />}
          {page === 'admin' && user.role === 'ADMIN' && <AdminPanel showMessage={showMessage} />}
        </div>
      )}
    </div>
  );
}

export default App;
