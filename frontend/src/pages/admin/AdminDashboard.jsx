import React, { useEffect, useState } from "react";
import { Row, Col, Table, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import { getAdminStatsApi } from "../../api/statsApi";
import { formatCurrency } from "../../utils/calculatePrice";
import { formatDate } from "../../utils/formatDate";
import Loader from "../../components/Loader";

const StatCard = ({ label, value }) => (
  <div className="stat-card h-100">
    <div className="text-muted-custom small mb-1">{label}</div>
    <div className="stat-value">{value}</div>
  </div>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAdminStatsApi()
      .then((res) => setStats(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;
  if (!stats) return <p>Could not load dashboard statistics.</p>;

  return (
    <div>
      <h2 className="display-font mb-4">Admin dashboard</h2>

      <Row className="g-3 mb-4">
        <Col md={3} sm={6}><StatCard label="Total users" value={stats.totalUsers} /></Col>
        <Col md={3} sm={6}><StatCard label="Customers" value={stats.totalCustomers} /></Col>
        <Col md={3} sm={6}><StatCard label="Vendors" value={stats.totalVendors} /></Col>
        <Col md={3} sm={6}><StatCard label="Brands" value={stats.totalBrands} /></Col>
        <Col md={3} sm={6}><StatCard label="Categories" value={stats.totalCategories} /></Col>
        <Col md={3} sm={6}><StatCard label="Products" value={stats.totalProducts} /></Col>
        <Col md={3} sm={6}><StatCard label="Total orders" value={stats.totalOrders} /></Col>
        <Col md={3} sm={6}><StatCard label="Total sales" value={formatCurrency(stats.totalSales)} /></Col>
        <Col md={3} sm={6}><StatCard label="Pending orders" value={stats.pendingOrders} /></Col>
        <Col md={3} sm={6}><StatCard label="Delivered orders" value={stats.deliveredOrders} /></Col>
        <Col md={3} sm={6}><StatCard label="Cancelled orders" value={stats.cancelledOrders} /></Col>
      </Row>

      <h5 className="mb-3">Recent orders</h5>
      <Table responsive hover className="bg-white">
        <thead>
          <tr>
            <th>Order</th>
            <th>Date</th>
            <th>Total</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {stats.recentOrders.map((order) => (
            <tr key={order._id}>
              <td className="small">
                <Link to="/admin/orders">#{order._id.slice(-8)}</Link>
              </td>
              <td className="small">{formatDate(order.orderDate)}</td>
              <td>{formatCurrency(order.totalAmount)}</td>
              <td>
                <Badge bg="secondary" className="text-capitalize">
                  {order.orderStatus.replace(/_/g, " ")}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default AdminDashboard;
