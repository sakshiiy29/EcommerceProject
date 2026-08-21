import React, { useEffect, useState } from "react";
import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { getCartApi } from "../api/cartApi";
import { placeOrderApi } from "../api/orderApi";
import { setCart, clearCartState } from "../redux/cartSlice";
import { formatCurrency } from "../utils/calculatePrice";
import Loader from "../components/Loader";

const emptyAddress = {
  name: "",
  contactNumber: "",
  houseNumber: "",
  area: "",
  city: "",
  state: "",
  country: "India",
  pincode: "",
};

const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { cart, totals } = useSelector((state) => state.cart);

  const [address, setAddress] = useState({ ...emptyAddress, name: user?.name || "" });
  const [paymentMethod, setPaymentMethod] = useState("cash_on_delivery");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);

  useEffect(() => {
    const loadCart = async () => {
      try {
        const res = await getCartApi();
        dispatch(setCart(res.data.data));
      } finally {
        setLoading(false);
      }
    };
    loadCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (e) => setAddress({ ...address, [e.target.name]: e.target.value });

  const validate = () => {
    for (const field of ["name", "contactNumber", "houseNumber", "area", "city", "state", "country", "pincode"]) {
      if (!address[field]?.trim()) {
        return `Please fill in ${field}`;
      }
    }
    if (!/^\d{7,15}$/.test(address.contactNumber)) return "Please enter a valid contact number";
    if (!/^\d{4,10}$/.test(address.pincode)) return "Please enter a valid pincode";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    if (!cart || cart.products.length === 0) {
      setError("Your cart is empty");
      return;
    }

    setError("");
    setPlacing(true);
    try {
      const res = await placeOrderApi({ shippingAddress: address, paymentMethod });
      dispatch(clearCartState());
      toast.success("Order placed successfully!");
      navigate(`/order-details/${res.data.data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Could not place order");
    } finally {
      setPlacing(false);
    }
  };

  if (loading) return <Loader fullPage />;

  return (
    <Container className="py-4">
      <h2 className="display-font mb-4">Checkout</h2>
      <Row className="g-4">
        <Col lg={7}>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSubmit}>
            <h5 className="mb-3">Shipping address</h5>
            <Row className="g-3 mb-3">
              <Col md={6}>
                <Form.Label className="small">Full name</Form.Label>
                <Form.Control name="name" value={address.name} onChange={handleChange} />
              </Col>
              <Col md={6}>
                <Form.Label className="small">Contact number</Form.Label>
                <Form.Control name="contactNumber" value={address.contactNumber} onChange={handleChange} />
              </Col>
              <Col md={6}>
                <Form.Label className="small">House / Flat number</Form.Label>
                <Form.Control name="houseNumber" value={address.houseNumber} onChange={handleChange} />
              </Col>
              <Col md={6}>
                <Form.Label className="small">Area</Form.Label>
                <Form.Control name="area" value={address.area} onChange={handleChange} />
              </Col>
              <Col md={6}>
                <Form.Label className="small">City</Form.Label>
                <Form.Control name="city" value={address.city} onChange={handleChange} />
              </Col>
              <Col md={6}>
                <Form.Label className="small">State</Form.Label>
                <Form.Control name="state" value={address.state} onChange={handleChange} />
              </Col>
              <Col md={6}>
                <Form.Label className="small">Country</Form.Label>
                <Form.Control name="country" value={address.country} onChange={handleChange} />
              </Col>
              <Col md={6}>
                <Form.Label className="small">Pincode</Form.Label>
                <Form.Control name="pincode" value={address.pincode} onChange={handleChange} />
              </Col>
            </Row>

            <h5 className="mb-3">Payment method</h5>
            <Form.Check
              type="radio"
              id="cod"
              name="paymentMethod"
              label="Cash on delivery"
              checked={paymentMethod === "cash_on_delivery"}
              onChange={() => setPaymentMethod("cash_on_delivery")}
              className="mb-2"
            />
            <Form.Check
              type="radio"
              id="online"
              name="paymentMethod"
              label="Online payment"
              checked={paymentMethod === "online"}
              onChange={() => setPaymentMethod("online")}
              className="mb-4"
            />

            <Button type="submit" className="btn-brand w-100" disabled={placing}>
              {placing ? "Placing order..." : "Place order"}
            </Button>
          </Form>
        </Col>

        <Col lg={5}>
          <div className="border rounded-3 p-4 bg-white">
            <h5 className="display-font mb-3">Order summary</h5>
            {cart?.products?.filter((p) => p.product_id).map((item) => (
              <div key={item.product_id._id} className="d-flex justify-content-between small mb-2">
                <span className="text-truncate" style={{ maxWidth: 200 }}>
                  {item.product_id.name} x {item.quantity}
                </span>
                <span>{formatCurrency(item.product_id.finalPrice * item.quantity)}</span>
              </div>
            ))}
            <hr />
            <div className="d-flex justify-content-between small mb-2">
              <span>Subtotal</span>
              <span>{formatCurrency(totals.subtotal)}</span>
            </div>
            <div className="d-flex justify-content-between small mb-2 text-success">
              <span>Discount</span>
              <span>-{formatCurrency(totals.totalDiscount)}</span>
            </div>
            <div className="d-flex justify-content-between fw-bold mt-3">
              <span>Total</span>
              <span>{formatCurrency(totals.finalCartAmount)}</span>
            </div>
            <p className="small text-muted-custom mt-2 mb-0">
              Delivery charges (if any) will be calculated at order placement.
            </p>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Checkout;
