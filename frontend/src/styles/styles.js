export const styles = {
  header: { background: '#ff6b6b', color: 'white', padding: '20px', textAlign: 'center', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' },
  welcome: { margin: '10px 0', fontSize: '14px' },
  message: { padding: '15px', margin: '10px 20px', borderRadius: '5px', fontWeight: 'bold' },
  loader: { textAlign: 'center', padding: '20px', fontSize: '16px', color: '#ff6b6b' },
  
  // Auth
  authContainer: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#f5f5f5' },
  authBox: { background: 'white', padding: '40px', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' },
  input: { width: '100%', padding: '12px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '5px', fontSize: '14px', boxSizing: 'border-box' },
  toggle: { textAlign: 'center', marginTop: '15px', fontSize: '14px' },
  link: { color: '#ff6b6b', cursor: 'pointer', fontWeight: 'bold' },
  
  // Navigation
  container: { maxWidth: '1200px', margin: '0 auto', padding: '20px' },
  nav: {
  display: 'flex',
  gap: '10px',
  marginBottom: '20px',
  flexWrap: 'wrap'
},
  navBtn: { padding: '12px 20px', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', transition: '0.3s' },
  button: { padding: '10px 20px', background: '#ff6b6b', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', transition: '0.3s' },
  
  // Menu
  categoryFilter: { display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' },
  categoryBtn: { padding: '8px 15px', border: 'none', borderRadius: '20px', cursor: 'pointer', transition: '0.3s' },
  menuGrid: {  display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px', marginTop: '20px' },
  menuItem: {  background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', border: '2px solid #714d4d' },
//   menuItem: {background: 'rgba(255, 0, 248, 0.15)',
// borderRadius: '16px',
// boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
// backdropFilter: 'blur(5.5px)',
// WebkitBackdropFilter: 'blur(5.5px)',
// border: '1px solid rgba(255, 0, 248, 0.45)'},
  category: { color: '#666', fontSize: '12px', margin: '5px 0' },
  price: { color: '#ff6b6b', fontSize: '20px', fontWeight: 'bold', margin: '10px 0' },
  availability: { fontSize: '12px', margin: '5px 0' },
  adminMenuActions: { display: 'flex', gap: '8px', marginTop: '10px', justifyContent: 'center'},
  
  // Cart
  cartList: { background: 'white', borderRadius: '10px', padding: '20px', marginBottom: '20px' },
  cartItemRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', borderBottom: '1px solid #eee' },
  quantityControl: { display: 'flex', gap: '10px', alignItems: 'center' },
  qtyBtn: { width: '30px', height: '30px', border: '1px solid #ddd', background: '#f5f5f5', cursor: 'pointer', borderRadius: '5px' },
  quantity: { minWidth: '30px', textAlign: 'center', fontWeight: 'bold' },
  itemTotal: { fontSize: '16px', fontWeight: 'bold', color: '#ff6b6b' },
  cartSummary: { background: 'white', padding: '20px', borderRadius: '10px', textAlign: 'right' },
  totalPrice: { color: '#ff6b6b', fontSize: '28px', margin: '15px 0' },
  emptyMessage: { textAlign: 'center', padding: '40px', color: '#999' },
  
  // Orders
  orderFilter: { display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' },
  statusBtn: { padding: '8px 15px', border: 'none', borderRadius: '5px', cursor: 'pointer' },
  statusBadge: { display: 'inline-block', padding: '5px 10px', background: '#fff3cd', borderRadius: '5px', fontSize: '12px', fontWeight: 'bold' },
  
  // Admin
  adminPanel: { background: 'white', borderRadius: '10px', padding: '20px' },
  adminSection: { marginBottom: '30px' },
  adminForm: { display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' },
  selectStatus: { padding: '8px', border: '1px solid #ddd', borderRadius: '5px', cursor: 'pointer' },
  
  // Table
  table: { width: '100%', borderCollapse: 'collapse', background: 'white', borderRadius: '10px', overflow: 'hidden', marginTop: '10px' },
};
