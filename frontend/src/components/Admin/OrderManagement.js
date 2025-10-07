import React, { useState, useEffect } from 'react';
import { getAllOrders, updateOrderStatus, deleteOrder } from '../../api';
import '../../styles/OrderManagement.css';

function OrderManagement() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await getAllOrders(token);
      setOrders(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const token = localStorage.getItem('adminToken');
      await updateOrderStatus(orderId, newStatus, token);
      alert('Order status updated!');
      fetchOrders();
      if (selectedOrder && selectedOrder._id === orderId) {
        setSelectedOrder({ ...selectedOrder, status: newStatus });
      }
    } catch (error) {
      console.error('Error updating order status:', error);
      alert('Failed to update order status');
    }
  };

  const handleDeleteOrder = async (orderId) => {
    if (window.confirm('Are you sure you want to delete this order?')) {
      try {
        const token = localStorage.getItem('adminToken');
        await deleteOrder(orderId, token);
        alert('Order deleted successfully!');
        fetchOrders();
        if (selectedOrder && selectedOrder._id === orderId) {
          setSelectedOrder(null);
        }
      } catch (error) {
        console.error('Error deleting order:', error);
        alert('Failed to delete order');
      }
    }
  };

  if (loading) {
    return <div className="loading">Loading orders...</div>;
  }

  return (
    <div className="order-management">
      <h1>Order Management</h1>
      
      <div className="orders-container">
        <div className="orders-list">
          <h2>All Orders ({orders.length})</h2>
          {orders.length === 0 ? (
            <p>No orders yet</p>
          ) : (
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id} className={selectedOrder?._id === order._id ? 'selected' : ''}>
                    <td onClick={() => setSelectedOrder(order)} style={{ cursor: 'pointer' }}>
                      {order._id.slice(-8)}
                    </td>
                    <td>{order.customerName}</td>
                    <td>${order.totalAmount.toFixed(2)}</td>
                    <td>
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                        className={`status-select ${order.status.toLowerCase()}`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td>{new Date(order.orderDate).toLocaleDateString()}</td>
                    <td>
                      <button className="view-btn" onClick={() => setSelectedOrder(order)}>View</button>
                      <button className="delete-btn" onClick={() => handleDeleteOrder(order._id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {selectedOrder && (
          <div className="order-details">
            <h2>Order Details</h2>
            <button className="close-btn" onClick={() => setSelectedOrder(null)}>×</button>
            
            <div className="detail-section">
              <h3>Order Information</h3>
              <p><strong>Order ID:</strong> {selectedOrder._id}</p>
              <p><strong>Date:</strong> {new Date(selectedOrder.orderDate).toLocaleString()}</p>
              <p><strong>Status:</strong> <span className={`status-badge ${selectedOrder.status.toLowerCase()}`}>{selectedOrder.status}</span></p>
              <p><strong>Payment Method:</strong> {selectedOrder.paymentMethod}</p>
            </div>

            <div className="detail-section">
              <h3>Customer Information</h3>
              <p><strong>Name:</strong> {selectedOrder.customerName}</p>
              <p><strong>Email:</strong> {selectedOrder.email}</p>
              <p><strong>Phone:</strong> {selectedOrder.phone}</p>
              <p><strong>Address:</strong></p>
              <p>
                {selectedOrder.address.street}<br />
                {selectedOrder.address.city}, {selectedOrder.address.state} {selectedOrder.address.zipCode}<br />
                {selectedOrder.address.country}
              </p>
            </div>

            <div className="detail-section">
              <h3>Order Items</h3>
              {selectedOrder.items.map((item, index) => (
                <div key={index} className="order-item">
                  <img src={item.image} alt={item.name} />
                  <div className="item-info">
                    <p><strong>{item.name}</strong></p>
                    <p>Size: {item.size} | Color: {item.color}</p>
                    <p>Quantity: {item.quantity}</p>
                    <p className="item-price">${item.price} × {item.quantity} = ${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
              <div className="order-total">
                <strong>Total Amount: ${selectedOrder.totalAmount.toFixed(2)}</strong>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default OrderManagement;
