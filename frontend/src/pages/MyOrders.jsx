import React, { useEffect, useState } from "react";
import { Container, Table, Badge, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { getMyOrdersApi, cancelOrderApi } from "../api/orderApi";
import { formatDate } from "../utils/formatDate";
import { formatCurrency } from "../utils/calculatePrice";
import ConfirmationModal from "../components/ConfirmationModal";
import Loader from "../components/Loader";

const statusVariant = {
  placed: "secondary",
  confirmed: "info",
  processing: "info",
  shipped: "primary",
  out_for_delivery: "primary",
  delivered: "success",
  cancelled: "danger",
};

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelTarget, setCancelTarget] = useState(null);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const res = await getMyOrdersApi();
      setOrders(res.data.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleCancel = async () => {
    try {
      await cancelOrderApi(cancelTarget);
      toast.success("Order cancelled");
      loadOrders();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not cancel order");
    } finally {
      setCancelTarget(null);
    }
  };

  if (loading) return <Loader fullPage />;

  return (
    <Container className="py-4">
      <h2 className="display-font mb-4">My orders</h2>

      {orders.length === 0 ? (
        <div className="text-center py-5">
          <p className="text-muted-custom mb-3">You haven't placed any orders yet.</p>
          <Link to="/shop" className="btn btn-brand">
            Start shopping
          </Link>
        </div>
      ) : (
        <Table responsive hover className="bg-white align-middle">
          <thead>
            <tr>
              <th>Order</th>
              <th>Date</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td className="small">#{order._id.slice(-8)}</td>
                <td className="small">{formatDate(order.orderDate)}</td>
                <td className="small">{order.products.length}</td>
                <td className="fw-semibold">{formatCurrency(order.totalAmount)}</td>
                <td>
                  <Badge bg={statusVariant[order.orderStatus] || "secondary"}>
                    {order.orderStatus.replace(/_/g, " ")}
                  </Badge>
                </td>
                <td className="text-end">
                  <Link to={`/order-details/${order._id}`} className="btn btn-sm btn-outline-secondary me-2">
                    View
                  </Link>
                  {!["delivered", "cancelled"].includes(order.orderStatus) && (
                    <Button
                      size="sm"
                      variant="outline-danger"
                      onClick={() => setCancelTarget(order._id)}
                    >
                      Cancel
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      <ConfirmationModal
        show={!!cancelTarget}
        title="Cancel this order?"
        message="This action cannot be undone."
        confirmLabel="Cancel order"
        onConfirm={handleCancel}
        onCancel={() => setCancelTarget(null)}
      />
    </Container>
  );
};

export default MyOrders;
