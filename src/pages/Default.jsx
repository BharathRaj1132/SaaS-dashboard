import React from "react";
import "../styles/dashboard.css";
import RevenueChart from "../components/charts/RevenueChart";
import ProjectionsChart from "../components/charts/ProjectionsChart";
import WorldMap from "../components/WorldMap";
import DonutChart from "../components/charts/DonutChart";
import { Link } from "react-router-dom";

const Default = () => {
  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">ByeWind</h2>
        <div className="menu-section">
          <h4>Favorites</h4>
          <ul>
            <li>Overview</li>
            <li>Projects</li>
          </ul>
        </div>
        <div className="menu-section">
          <h4>Dashboards</h4>
          <ul>
            <li className="active">Default</li>
            <li>eCommerce</li>
            <li>Projects</li>
            <li>Online Courses</li>
          </ul>
        </div>
        <div className="menu-section">
          <h4>Pages</h4>
          <ul>
            <li>User Profile</li>
            <li>Account</li>
            <li>Corporate</li>
            <li>Blog</li>
            <li>Social</li>
          </ul>
        </div>
      </aside>

      {/* Main Section */}
      <main className="main-content">
        {/* Stats cards */}
        <div className="stats-grid">
          <div className="card stat-card">
            <h4>Customers</h4>
            <p className="value">3,781</p>
            <span className="change up">+11.01%</span>
          </div>
          <Link to="/orders" className="card stat-card link-card">
            <h4>Orders</h4>
            <p className="value">1,219</p>
            <span className="change down">-0.03%</span>
          </Link>
          <div className="card stat-card">
            <h4>Revenue</h4>
            <p className="value">$695</p>
            <span className="change up">+15.03%</span>
          </div>
          <div className="card stat-card">
            <h4>Growth</h4>
            <p className="value">30.1%</p>
            <span className="change down">-6.08%</span>
          </div>
        </div>

        {/* Charts */}
        <div className="charts-grid">
          <div className="card"><ProjectionsChart /></div>
          <div className="card"><WorldMap /></div>
        </div>

        <div className="card full-width">
          <RevenueChart />
        </div>

        {/* Bottom grid: table + donut */}
        <div className="charts-grid">
          <div className="card table-card">
            <h3>Top Selling Products</h3>
            <table className="products-table">
              <thead>
                <tr>
                  <th>Name</th><th>Price</th><th>Quantity</th><th>Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>ASOS Ridley High Waist</td><td>$79.49</td><td>82</td><td>$6,518</td></tr>
                <tr><td>Marco Lightweight Shirt</td><td>$128.50</td><td>37</td><td>$4,754</td></tr>
                <tr><td>Half Sleeve Shirt</td><td>$39.99</td><td>64</td><td>$2,559</td></tr>
                <tr><td>Lightweight Jacket</td><td>$20.00</td><td>184</td><td>$3,680</td></tr>
                <tr><td>Marco Shoes</td><td>$79.49</td><td>64</td><td>$1,965</td></tr>
              </tbody>
            </table>
          </div>
          <div className="card donut-card">
            <h3>Total Sales</h3>
            <DonutChart />
          </div>
        </div>
      </main>

      {/* Rightbar */}
      <aside className="rightbar">
        <div className="section">
          <h3>Notifications</h3>
          <ul>
            <li>You have a bug that needs...</li>
            <li>New user registered</li>
            <li>Released a new version</li>
            <li>Submitted a bug</li>
            <li>Modified A data in Page X</li>
            <li>Deleted a page in Project X</li>
          </ul>
        </div>
        <div className="section">
          <h3>Contacts</h3>
          <ul>
            <li>Natalie Craig</li>
            <li>Drew Cano</li>
            <li>Orlando Diggs</li>
            <li>Andi Lane</li>
            <li>Kate Morrison</li>
            <li>Koray Okumus</li>
          </ul>
        </div>
      </aside>
    </div>
  );
};

export default Default;
