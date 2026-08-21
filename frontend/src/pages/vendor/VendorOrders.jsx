import React, { useEffect, useState } from "react";
import { Table, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import { getVendorOrdersApi } from "../../api/orderApi";
import { formatDate } from "../../utils/formatDate";
import { formatCurrency } from "../../utils/calculatePrice";
import { useSelector } from "react-redux";
import Loader from "../../components/Loader";

const statusVariant = {
  placed: "secondary",
  confirmed: "info",
  processing: "info",
  shipped: "primary",
  out_for_delivery: "primary",
  delivered: "success",
  cancelled: "danger",
};

const VendorOrders = () => {
  const { user } = useSelector((state) => state.auth);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getVendorOrdersApi()
      .then((res) => setOrders(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <h2 className="display-font mb-4">Orders containing my products</h2>

      {orders.length === 0 ? (
        <p className="text-muted-custom">No orders yet.</p>
      ) : (
        <Table responsive hover className="bg-white align-middle">
          <thead>
            <tr>
              <th>Order</th>
              <th>Date</th>
              <th>My items</th>
              <th>My revenue</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => {
              const myItems = order.products.filter(
                (p) => p.vendor_id?.toString() === user?._id?.toString() || p.vendor_id === user?._id
              );
              const myRevenue = myItems.reduce((sum, item) => sum + item.finalPrice * item.quantity, 0);
              return (
                <tr key={order._id}>
                  <td className="small">
                    <Link to={`/order-details/${order._id}`}>#{order._id.slice(-8)}</Link>
                  </td>
                  <td className="small">{formatDate(order.orderDate)}</td>
                  <td className="small">{myItems.length}</td>
                  <td className="fw-semibold">{formatCurrency(myRevenue)}</td>
                  <td>
                    <Badge bg={statusVariant[order.orderStatus] || "secondary"} className="text-capitalize">
                      {order.orderStatus.replace(/_/g, " ")}
                    </Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      )}
    </div>
  );
};

export default VendorOrders;
