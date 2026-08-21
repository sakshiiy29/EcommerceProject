import React, { useEffect, useState } from "react";
import { Table, Button } from "react-bootstrap";
import { toast } from "react-toastify";
import { getAllProductsApi } from "../../api/productApi";
import { deleteReviewApi } from "../../api/reviewApi";
import Rating from "../../components/Rating";
import Loader from "../../components/Loader";
import ConfirmationModal from "../../components/ConfirmationModal";

const ReviewManagement = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadReviews = async () => {
    setLoading(true);
    try {
      const res = await getAllProductsApi({ limit: 200 });
      const flattened = [];
      res.data.data.forEach((product) => {
        (product.reviews || []).forEach((review) => {
          flattened.push({
            productId: product._id,
            productName: product.name,
            reviewId: review._id,
            rating: review.rating,
            comment: review.comment,
          });
        });
      });
      setRows(flattened);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReviews();
  }, []);

  const handleDelete = async () => {
    try {
      await deleteReviewApi(deleteTarget.productId, deleteTarget.reviewId);
      toast.success("Review deleted");
      loadReviews();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not delete review");
    } finally {
      setDeleteTarget(null);
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h2 className="display-font mb-4">Review management</h2>

      {rows.length === 0 ? (
        <p className="text-muted-custom">No reviews yet.</p>
      ) : (
        <Table responsive hover className="bg-white align-middle">
          <thead>
            <tr>
              <th>Product</th>
              <th>Rating</th>
              <th>Comment</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.reviewId}>
                <td className="small">{row.productName}</td>
                <td><Rating value={row.rating} /></td>
                <td className="small">{row.comment}</td>
                <td className="text-end">
                  <Button size="sm" variant="outline-danger" onClick={() => setDeleteTarget(row)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      <ConfirmationModal
        show={!!deleteTarget}
        title="Delete this review?"
        message="This action cannot be undone."
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export default ReviewManagement;
