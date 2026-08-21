import React, { useEffect, useState } from "react";
import { Container, Row, Col, Badge, Button } from "react-bootstrap";
import { useParams, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { getOrderByIdApi, cancelOrderApi } from "../api/orderApi";
import { getImageUrl } from "../utils/getImageUrl";
import { formatCurrency } from "../utils/calculatePrice";
import { formatDateTime } from "../utils/formatDate";
import Loader from "../components/Loader";
import ConfirmationModal from "../components/ConfirmationModal";

const statusVariant = {
  placed: "secondary",
  confirmed: "info",
  processing: "info",
  shipped: "primary",
  out_for_delivery: "primary",
  delivered: "success",
  cancelled: "danger",
};

const STATUS_STEPS = ["placed", "confirmed", "processing", "shipped", "out_for_delivery", "delivered"];

const OrderDetails = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showCancel, setShowCancel] = useState(false);

  const loadOrder = async () => {
    setLoading(true);
    try {
      const res = await getOrderByIdApi(id);
      setOrder(res.data.data);
    } catch (err) {
      setOrder(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrder();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleCancel = async () => {
    try {
      await cancelOrderApi(id);
      toast.success("Order cancelled");
      loadOrder();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not cancel order");
    } finally {
      setShowCancel(false);
    }
  };

  if (loading) return <Loader fullPage />;
  if (!order) {
    return (
      <Container className="py-5 text-center">
        <h4>Order not found</h4>
        <Link to="/my-orders">Back to my orders</Link>
      </Container>
    );
  }

  const currentStepIndex = STATUS_STEPS.indexOf(order.orderStatus);

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
        <div>
          <h2 className="display-font mb-1">Order #{order._id.slice(-8)}</h2>
          <p className="text-muted-custom mb-0 small">Placed on {formatDateTime(order.orderDate)}</p>
        </div>
        <Badge bg={statusVariant[order.orderStatus] || "secondary"} className="fs-6">
          {order.orderStatus.replace(/_/g, " ")}
        </Badge>
      </div>

      {order.orderStatus !== "cancelled" && (
        <div className="d-flex justify-content-between mb-5 flex-wrap gap-2">
          {STATUS_STEPS.map((step, idx) => (
            <div key={step} className="text-center flex-fill">
              <div
                className={`mx-auto mb-2 rounded-circle d-flex align-items-center justify-content-center ${
                  idx <= currentStepIndex ? "bg-success text-white" : "bg-light text-muted"
                }`}
                style={{ width: 28, height: 28, fontSize: 12 }}
              >
                {idx + 1}
              </div>
              <div className="small text-capitalize">{step.replace(/_/g, " ")}</div>
            </div>
          ))}
        </div>
      )}

      <Row className="g-4">
        <Col lg={7}>
          <h5 className="mb-3">Items</h5>
          {order.products.map((item, idx) => (
            <div key={idx} className="d-flex align-items-center gap-3 py-3 border-bottom">
              <img
                src={getImageUrl(item.productImage)}
                alt={item.productName}
                style={{ width: 64, height: 64, objectFit: "cover", borderRadius: 8 }}
              />
              <div className="flex-grow-1">
                <div className="fw-semibold">{item.productName}</div>
                <div className="small text-muted-custom">
                  Qty: {item.quantity} × {formatCurrency(item.finalPrice)}
                </div>
              </div>
              <div className="fw-bold">{formatCurrency(item.finalPrice * item.quantity)}</div>
            </div>
          ))}

          {!["delivered", "cancelled"].includes(order.orderStatus) && (
            <Button variant="outline-danger" size="sm" className="mt-4" onClick={() => setShowCancel(true)}>
              Cancel order
            </Button>
          )}
        </Col>

        <Col lg={5}>
          <div className="border rounded-3 p-4 bg-white mb-4">
            <h6 className="mb-3">Shipping address</h6>
            <p className="small mb-1">{order.shippingAddress.name}</p>
            <p className="small mb-1">{order.shippingAddress.contactNumber}</p>
            <p className="small mb-0 text-muted-custom">
              {order.shippingAddress.houseNumber}, {order.shippingAddress.area},{" "}
              {order.shippingAddress.city}, {order.shippingAddress.state},{" "}
              {order.shippingAddress.country} - {order.shippingAddress.pincode}
            </p>
          </div>

          <div className="border rounded-3 p-4 bg-white">
            <h6 className="mb-3">Payment summary</h6>
            <div className="d-flex justify-content-between small mb-2">
              <span>Subtotal</span>
              <span>{formatCurrency(order.subtotal)}</span>
            </div>
            <div className="d-flex justify-content-between small mb-2 text-success">
              <span>Discount</span>
              <span>-{formatCurrency(order.discountAmount)}</span>
            </div>
            <div className="d-flex justify-content-between small mb-2">
              <span>Delivery charge</span>
              <span>{formatCurrency(order.deliveryCharge)}</span>
            </div>
            <hr />
            <div className="d-flex justify-content-between fw-bold mb-3">
              <span>Total</span>
              <span>{formatCurrency(order.totalAmount)}</span>
            </div>
            <div className="small text-muted-custom text-capitalize">
              Payment method: {order.paymentMethod.replace(/_/g, " ")}
            </div>
            <div className="small text-muted-custom text-capitalize">
              Payment status: {order.paymentStatus}
            </div>
          </div>
        </Col>
      </Row>

      <ConfirmationModal
        show={showCancel}
        title="Cancel this order?"
        message="This action cannot be undone."
        confirmLabel="Cancel order"
        onConfirm={handleCancel}
        onCancel={() => setShowCancel(false)}
      />
    </Container>
  );
};

export default OrderDetails;
