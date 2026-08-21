import React, { useEffect, useState } from "react";
import { Table, Row, Col } from "react-bootstrap";
import { getAllOrdersApi } from "../../api/orderApi";
import { formatCurrency } from "../../utils/calculatePrice";
import { formatDate } from "../../utils/formatDate";
import Loader from "../../components/Loader";

const SalesReport = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllOrdersApi()
      .then((res) => setOrders(res.data.data.filter((o) => o.orderStatus !== "cancelled")))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  const totalSales = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const totalOrders = orders.length;
  const avgOrderValue = totalOrders ? totalSales / totalOrders : 0;

  return (
    <div>
      <h2 className="display-font mb-4">Sales report</h2>

      <Row className="g-3 mb-4">
        <Col md={4}>
          <div className="stat-card">
            <div className="text-muted-custom small mb-1">Total sales</div>
            <div className="stat-value">{formatCurrency(totalSales)}</div>
          </div>
        </Col>
        <Col md={4}>
          <div className="stat-card">
            <div className="text-muted-custom small mb-1">Total orders</div>
            <div className="stat-value">{totalOrders}</div>
          </div>
        </Col>
        <Col md={4}>
          <div className="stat-card">
            <div className="text-muted-custom small mb-1">Average order value</div>
            <div className="stat-value">{formatCurrency(avgOrderValue)}</div>
          </div>
        </Col>
      </Row>

      <Table responsive hover className="bg-white">
        <thead>
          <tr>
            <th>Order</th>
            <th>Date</th>
            <th>Items</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o._id}>
              <td className="small">#{o._id.slice(-8)}</td>
              <td className="small">{formatDate(o.orderDate)}</td>
              <td className="small">{o.products.length}</td>
              <td className="fw-semibold">{formatCurrency(o.totalAmount)}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default SalesReport;
