import React, { useEffect, useState } from "react";
import { API_URL } from "../data/apipath";
import "./dashboard.css";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    pendingOrders: 0,
    earnings: 0,
  });

  const [feedbacks, setFeedbacks] = useState([]);

  // Fetch products for stats
  const fetchProducts = async () => {
    const firmId = localStorage.getItem("firmId");
    try {
      const response = await fetch(`${API_URL}/product/${firmId}/products`);
      const data = await response.json();

      if (response.ok) {
        setStats((prev) => ({
          ...prev,
          totalProducts: data.products.length,
        }));
      } else {
        console.error("Error fetching products:", data.error);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();

    // Dummy values for other stats
    setStats((prev) => ({
      ...prev,
      totalOrders: 120,
      pendingOrders: 8,
      earnings: 25400,
    }));

    // Dummy feedback (replace with API later)
    setFeedbacks([
      { id: 1, customer: "Amit Sharma", review: "Great quality products!", rating: 5 },
      { id: 2, customer: "Neha Verma", review: "Fast delivery, very satisfied.", rating: 4 },
      { id: 3, customer: "Ravi Kumar", review: "Product was good but packaging could be better.", rating: 3 },
    ]);
  }, []);

  return (
    <div className="dashboard-container">
      <h2>Vendor Dashboard</h2>

      {/* Stats cards */}
      <div className="cards-container">
        <div className="card">
          <h3>Total Products</h3>
          <p>{stats.totalProducts}</p>
        </div>

        <div className="card">
          <h3>Total Orders</h3>
          <p>{stats.totalOrders}</p>
        </div>

        <div className="card">
          <h3>Pending Orders</h3>
          <p>{stats.pendingOrders}</p>
        </div>

        <div className="card">
          <h3>Earnings</h3>
          <p>₹ {stats.earnings}</p>
        </div>
      </div>

      {/* Feedback Section */}
      <div className="feedback-section">
        <h3>Recent Customer Feedback</h3>
        {feedbacks.length > 0 ? (
          <ul className="feedback-list">
            {feedbacks.map((fb) => (
              <li key={fb.id} className="feedback-item">
                <p>
                  <strong>{fb.customer}</strong> ⭐ {fb.rating}/5
                </p>
                <p>"{fb.review}"</p>
              </li>
            ))}
          </ul>
        ) : (
          <p>No feedback available yet.</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
