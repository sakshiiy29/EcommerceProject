import React, { useEffect, useState } from "react";
import { Row, Col, Table, Badge } from "react-bootstrap";
import { getVendorStatsApi } from "../../api/statsApi";
import { formatCurrency } from "../../utils/calculatePrice";
import { formatDate } from "../../utils/formatDate";
import Loader from "../../components/Loader";

const StatCard = ({ label, value }) => (
  <div className="stat-card h-100">
    <div className="text-muted-custom small mb-1">{label}</div>
    <div className="stat-value">{value}</div>
  </div>
);

const VendorDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getVendorStatsApi()
      .then((res) => setStats(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;
  if (!stats) return <p>Could not load dashboard statistics.</p>;

  return (
    <div>
      <h2 className="display-font mb-4">Vendor dashboard</h2>

      <Row className="g-3 mb-4">
        <Col md={4} sm={6}><StatCard label="Total products" value={stats.totalProducts} /></Col>
        <Col md={4} sm={6}><StatCard label="Active products" value={stats.activeProducts} /></Col>
        <Col md={4} sm={6}><StatCard label="Out of stock" value={stats.outOfStockProducts} /></Col>
        <Col md={4} sm={6}><StatCard label="Products sold" value={stats.totalProductsSold} /></Col>
        <Col md={4} sm={6}><StatCard label="Revenue" value={formatCurrency(stats.vendorRevenue)} /></Col>
        <Col md={4} sm={6}><StatCard label="Total orders" value={stats.totalVendorOrders} /></Col>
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
              <td className="small">#{order._id.slice(-8)}</td>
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

export default VendorDashboard;
