import React, { useEffect, useState } from "react";
import { Table, Badge, Form } from "react-bootstrap";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { getAllOrdersApi, updateOrderStatusApi } from "../../api/orderApi";
import { formatDate } from "../../utils/formatDate";
import { formatCurrency } from "../../utils/calculatePrice";
import Loader from "../../components/Loader";

const STATUS_OPTIONS = [
  "placed",
  "confirmed",
  "processing",
  "shipped",
  "out_for_delivery",
  "delivered",
  "cancelled",
];

const statusVariant = {
  placed: "secondary",
  confirmed: "info",
  processing: "info",
  shipped: "primary",
  out_for_delivery: "primary",
  delivered: "success",
  cancelled: "danger",
};

const OrderList = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const res = await getAllOrdersApi();
      setOrders(res.data.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await updateOrderStatusApi(id, status);
      toast.success("Order status updated");
      loadOrders();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update status");
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h2 className="display-font mb-4">Orders</h2>
      <Table responsive hover className="bg-white align-middle">
        <thead>
          <tr>
            <th>Order</th>
            <th>Date</th>
            <th>Items</th>
            <th>Total</th>
            <th>Payment</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order._id}>
              <td className="small">
                <Link to={`/order-details/${order._id}`}>#{order._id.slice(-8)}</Link>
              </td>
              <td className="small">{formatDate(order.orderDate)}</td>
              <td className="small">{order.products.length}</td>
              <td className="fw-semibold">{formatCurrency(order.totalAmount)}</td>
              <td className="small text-capitalize">{order.paymentMethod.replace(/_/g, " ")}</td>
              <td style={{ width: 170 }}>
                {order.orderStatus === "cancelled" ? (
                  <Badge bg="danger">Cancelled</Badge>
                ) : (
                  <Form.Select
                    size="sm"
                    value={order.orderStatus}
                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s.replace(/_/g, " ")}
                      </option>
                    ))}
                  </Form.Select>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default OrderList;
