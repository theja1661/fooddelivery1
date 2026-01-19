import { styles } from '../styles/styles';

export function Cart({ cart, onUpdateQuantity, onRemoveItem, onPlaceOrder, loading }) {
  const getCartTotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);
  };

  const getCartItemCount = () => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  };

  return (
    <div>
      <h2>Shopping Cart</h2>
      {cart.length === 0 ? (
        <p style={styles.emptyMessage}>Your cart is empty. Add items to continue!</p>
      ) : (
        <>
          <div style={styles.cartList}>
            {cart.map((item) => (
              <div key={item.id} style={styles.cartItemRow}>
                <div>
                  <h4>{item.name}</h4>
                  <p>Rs.{item.price.toFixed(2)} each</p>
                </div>
                <div style={styles.quantityControl}>
                  <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} style={styles.qtyBtn}>-</button>
                  <span style={styles.quantity}>{item.quantity}</span>
                  <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} style={styles.qtyBtn}>+</button>
                </div>
                <div>
                  <p style={styles.itemTotal}>Rs.{(item.price * item.quantity).toFixed(2)}</p>
                  <button onClick={() => onRemoveItem(item.id)} style={{...styles.button, background: '#dc3545', padding: '5px 10px'}}>Remove</button>
                </div>
              </div>
            ))}
          </div>
          <div style={styles.cartSummary}>
            <h3>Order Summary</h3>
            <p>Items: {getCartItemCount()}</p>
            <h2 style={styles.totalPrice}>Total: Rs.{getCartTotal()}</h2>
            <button onClick={onPlaceOrder} style={{...styles.button, width: '100%', padding: '15px', fontSize: '16px'}} disabled={loading}>
              Place Order
            </button>
          </div>
        </>
      )}
    </div>
  );
}
