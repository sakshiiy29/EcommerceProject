import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Row, Col, Button, Form, Alert, Badge } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-toastify";
import {
  getProductByIdApi,
  getProductsByCategoryApi,
} from "../api/productApi";
import { addReviewApi, updateReviewApi, deleteReviewApi } from "../api/reviewApi";
import { addToCartApi, getCartApi } from "../api/cartApi";
import { setCart } from "../redux/cartSlice";
import { getImageUrl } from "../utils/getImageUrl";
import { calculateFinalPrice } from "../utils/calculatePrice";
import Rating from "../components/Rating";
import ProductList from "../components/ProductList";
import Loader from "../components/Loader";

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);

  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });
  const [reviewError, setReviewError] = useState("");
  const [editingReviewId, setEditingReviewId] = useState(null);

  const loadProduct = async () => {
    setLoading(true);
    try {
      const res = await getProductByIdApi(id);
      const p = res.data.data;
      setProduct(p);
      setActiveImage(p.mainImage);
      setQuantity(1);

      if (p.category_id?._id) {
        const relRes = await getProductsByCategoryApi(p.category_id._id);
        setRelated(relRes.data.data.filter((rp) => rp._id !== p._id).slice(0, 4));
      }
    } catch (err) {
      setProduct(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProduct();
    window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.info("Please log in to add items to your cart");
      return;
    }
    setAddingToCart(true);
    try {
      const res = await addToCartApi(product.id, quantity);
      dispatch(setCart(res.data.data));
      toast.success("Added to cart");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not add to cart");
    } finally {
      setAddingToCart(false);
    }
  };

  const myReview = product?.reviews?.find((r) => r.user_id?._id === user?._id || r.user_id === user?._id);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewError("");
    try {
      if (editingReviewId) {
        await updateReviewApi(product._id, editingReviewId, reviewForm);
        toast.success("Review updated");
      } else {
        await addReviewApi(product._id, reviewForm);
        toast.success("Review added");
      }
      setEditingReviewId(null);
      setReviewForm({ rating: 5, comment: "" });
      loadProduct();
    } catch (err) {
      setReviewError(err.response?.data?.message || "Could not submit review");
    }
  };

  const handleEditReview = (review) => {
    setEditingReviewId(review._id);
    setReviewForm({ rating: review.rating, comment: review.comment });
  };

  const handleDeleteReview = async (reviewId) => {
    try {
      await deleteReviewApi(product._id, reviewId);
      toast.success("Review deleted");
      loadProduct();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not delete review");
    }
  };

  if (loading) return <Loader fullPage />;
  if (!product) {
    return (
      <Container className="py-5 text-center">
        <h4>Product not found</h4>
        <Link to="/shop">Back to shop</Link>
      </Container>
    );
  }

  const finalPrice = calculateFinalPrice(product.price, product.discount);
  const allImages = [product.mainImage, ...(product.productImages || [])];

  return (
    <Container className="py-4">
      <Row className="g-4">
        <Col md={5}>
          <div className="mb-3 rounded-3 overflow-hidden" style={{ background: "#f2f0ec" }}>
            <img
              src={getImageUrl(activeImage)}
              alt={product.name}
              className="w-100"
              style={{ aspectRatio: "1/1", objectFit: "cover" }}
            />
          </div>
          <div className="d-flex gap-2">
            {allImages.map((img, idx) => (
              <button
                key={idx}
                className="border-0 p-0 rounded-2 overflow-hidden"
                style={{ width: 64, height: 64 }}
                onClick={() => setActiveImage(img)}
              >
                <img
                  src={getImageUrl(img)}
                  alt=""
                  className="w-100 h-100"
                  style={{ objectFit: "cover" }}
                />
              </button>
            ))}
          </div>
        </Col>

        <Col md={7}>
          <div className="text-muted-custom small mb-1">{product.brand_id?.brandName}</div>
          <h2 className="display-font mb-2">{product.name}</h2>
          <div className="mb-3">
            <Rating value={product.averageRating || 0} count={product.totalReviews || 0} size={18} />
          </div>

          <div className="d-flex align-items-baseline gap-3 mb-3">
            <span className="fs-3 fw-bold">₹{finalPrice.toLocaleString("en-IN")}</span>
            {product.discount > 0 && (
              <>
                <span className="price-strike fs-5">₹{product.price.toLocaleString("en-IN")}</span>
                <Badge className="badge-discount">{product.discount}% off</Badge>
              </>
            )}
          </div>

          <p className="text-muted-custom">{product.description}</p>

          <div className="mb-3 small">
            <span className="text-muted-custom">Category: </span>
            {product.category_id?.categoryName}
          </div>

          <div className="mb-4">
            {product.isAvailable ? (
              <span className="text-success small fw-semibold">
                In stock ({product.quantity} available)
              </span>
            ) : (
              <span className="text-danger small fw-semibold">Out of stock</span>
            )}
          </div>

          {product.isAvailable && (
            <div className="d-flex align-items-center gap-3 mb-3">
              <Form.Select
                style={{ width: 100 }}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
              >
                {Array.from({ length: Math.min(product.quantity, 10) }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </Form.Select>
              <Button
                className="btn-brand"
                onClick={handleAddToCart}
                disabled={addingToCart || (isAuthenticated && user?.role !== "customer")}
              >
                {addingToCart ? "Adding..." : "Add to cart"}
              </Button>
            </div>
          )}
          {isAuthenticated && user?.role !== "customer" && (
            <div className="small text-muted-custom">Only customer accounts can purchase items.</div>
          )}
        </Col>
      </Row>

      {/* Reviews */}
      <Row className="mt-5">
        <Col lg={8}>
          <h4 className="display-font mb-3">Customer reviews</h4>

          {isAuthenticated && user?.role === "customer" && !myReview && (
            <Form onSubmit={handleReviewSubmit} className="mb-4 p-3 border rounded-3">
              {reviewError && <Alert variant="danger">{reviewError}</Alert>}
              <Form.Group className="mb-2">
                <Form.Label className="small fw-semibold">Your rating</Form.Label>
                <Form.Select
                  style={{ width: 120 }}
                  value={reviewForm.rating}
                  onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                >
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {n} star{n > 1 ? "s" : ""}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label className="small fw-semibold">Comment</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                  required
                />
              </Form.Group>
              <Button type="submit" size="sm" className="btn-brand">
                Submit review
              </Button>
            </Form>
          )}

          {editingReviewId && (
            <Form onSubmit={handleReviewSubmit} className="mb-4 p-3 border rounded-3">
              {reviewError && <Alert variant="danger">{reviewError}</Alert>}
              <Form.Group className="mb-2">
                <Form.Label className="small fw-semibold">Edit rating</Form.Label>
                <Form.Select
                  style={{ width: 120 }}
                  value={reviewForm.rating}
                  onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                >
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {n} star{n > 1 ? "s" : ""}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                  required
                />
              </Form.Group>
              <div className="d-flex gap-2">
                <Button type="submit" size="sm" className="btn-brand">
                  Save changes
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline-secondary"
                  onClick={() => setEditingReviewId(null)}
                >
                  Cancel
                </Button>
              </div>
            </Form>
          )}

          {product.reviews?.length === 0 && (
            <p className="text-muted-custom">No reviews yet. Be the first to share your thoughts.</p>
          )}

          {[...(product.reviews || [])].reverse().map((review) => (
            <div key={review._id} className="border-bottom py-3">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <div className="fw-semibold">{review.user_id?.name || "Anonymous"}</div>
                  <Rating value={review.rating} />
                </div>
                {(review.user_id?._id === user?._id || user?.role === "admin") && (
                  <div className="d-flex gap-2">
                    {review.user_id?._id === user?._id && (
                      <button
                        className="btn btn-sm btn-link text-decoration-none p-0"
                        onClick={() => handleEditReview(review)}
                      >
                        Edit
                      </button>
                    )}
                    <button
                      className="btn btn-sm btn-link text-danger text-decoration-none p-0"
                      onClick={() => handleDeleteReview(review._id)}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
              <p className="mb-0 mt-2 small">{review.comment}</p>
            </div>
          ))}
        </Col>
      </Row>

      {/* Related products */}
      {related.length > 0 && (
        <div className="mt-5">
          <h4 className="display-font mb-3">Related products</h4>
          <ProductList products={related} />
        </div>
      )}
    </Container>
  );
};

export default ProductDetails;
