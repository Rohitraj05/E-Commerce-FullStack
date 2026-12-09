import React, { useState, useEffect } from "react";
import "./style.css";


const OrderTracking = ({ orderId }) => {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulating an API call
    setTimeout(() => {
      setOrder({
        id: orderId,
        status: "Out for Delivery",
        estimatedTime: "30 minutes",
        items: [
          { name: "Apples", quantity: 2 },
          { name: "Milk", quantity: 1 },
          { name: "Bread", quantity: 1 },
        ],
      });
      setLoading(false);
    }, 1000);
  }, [orderId]);

  if (loading) {
    return <p className="text-center text-gray-500">Loading order details...</p>;
  }

  return (
    
    <div className="p-6 border rounded-2xl shadow-2xl max-w-md mx-auto bg-white mt-10 order-tracking-container" >
      <h2 className="text-2xl font-bold text-green-600 mb-4 text-center order-tracking-title" >Order Tracking</h2>
      <p className="text-lg order-detail"><strong>Order ID:</strong> {order.id}</p>
      <p className="text-lg order-status"><strong>Status:</strong> <span className="text-blue-500">{order.status}</span></p>
      <p className="text-lg order-time"><strong>Estimated Delivery Time:</strong> <span className="text-red-500">{order.estimatedTime}</span></p>
      <h3 className="font-semibold mt-4 text-lg item">Items:</h3>
      <ul className="list-disc pl-5 mt-2 item-list ">
        {order.items.map((item, index) => (
          <li key={index} className="text-gray-700 text-lg">
            {item.name} - {item.quantity}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default OrderTracking;