import React, { useEffect, useState } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  getCartApi,
  increaseQuantityApi,
  decreaseQuantityApi,
  removeProductApi,
  clearCartApi,
} from "../api/cartApi";
import { setCart, clearCartState } from "../redux/cartSlice";
import CartItem from "../components/CartItem";
import Loader from "../components/Loader";
import { formatCurrency } from "../utils/calculatePrice";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cart, totals } = useSelector((state) => state.cart);
  const [loading, setLoading] = useState(true);

  // const loadCart = async () => {
  //   setLoading(true);
  //   try {
  //     const res = await getCartApi();
  //     dispatch(setCart(res.data.data));
  //   } catch (err) {
  //     // ignore
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const loadCart = async () => {
  setLoading(true);

  try {
    const res = await getCartApi();

    console.log("GET CART RESPONSE");
    console.log(res.data);

    dispatch(setCart(res.data.data));
  } catch (err) {
    console.log(err);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    loadCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleIncrease = async (productId) => {
    try {
      const res = await increaseQuantityApi(productId);
      dispatch(setCart(res.data.data));
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update quantity");
    }
  };

  const handleDecrease = async (productId) => {
    try {
      const res = await decreaseQuantityApi(productId);
      dispatch(setCart(res.data.data));
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update quantity");
    }
  };

  const handleRemove = async (productId) => {
    try {
      const res = await removeProductApi(productId);
      dispatch(setCart(res.data.data));
      toast.success("Item removed");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not remove item");
    }
  };

  const handleClear = async () => {
    try {
      await clearCartApi();
      dispatch(clearCartState());
      toast.success("Cart cleared");
    } catch (err) {
      toast.error("Could not clear cart");
    }
  };

  if (loading) return <Loader fullPage />;

  const items = cart?.products?.filter((p) => p.product_id) || [];

  if (items.length === 0) {
    return (
      <Container className="py-5 text-center">
        <h3 className="display-font mb-3">Your cart is empty</h3>
        <p className="text-muted-custom mb-4">Looks like you haven't added anything yet.</p>
        <Link to="/shop" className="btn btn-brand">
          Continue shopping
        </Link>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="display-font mb-0">Your cart</h2>
        <Button variant="outline-danger" size="sm" onClick={handleClear}>
          Clear cart
        </Button>
      </div>

      <Row className="g-4">
        <Col lg={8}>
          {items.map((item) => (
            <CartItem
              key={item.product_id._id}
              item={item}
              onIncrease={handleIncrease}
              onDecrease={handleDecrease}
              onRemove={handleRemove}
            />
          ))}
        </Col>

        <Col lg={4}>
          <div className="border rounded-3 p-4 bg-white">
            <h5 className="display-font mb-3">Order summary</h5>
            <div className="d-flex justify-content-between small mb-2">
              <span>Subtotal ({totals.totalQuantity} items)</span>
              <span>{formatCurrency(totals.subtotal)}</span>
            </div>
            <div className="d-flex justify-content-between small mb-2 text-success">
              <span>Discount</span>
              <span>-{formatCurrency(totals.totalDiscount)}</span>
            </div>
            <hr />
            <div className="d-flex justify-content-between fw-bold mb-4">
              <span>Total</span>
              <span>{formatCurrency(totals.finalCartAmount)}</span>
            </div>
            <Button className="btn-brand w-100" onClick={() => navigate("/checkout")}>
              Proceed to checkout
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Cart;