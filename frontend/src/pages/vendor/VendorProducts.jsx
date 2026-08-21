import React, { useEffect, useState } from "react";
import { Table, Badge, Button, Image, Form } from "react-bootstrap";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { getMyProductsApi, deleteProductApi, updateProductApi } from "../../api/productApi";
import { getImageUrl } from "../../utils/getImageUrl";
import { formatCurrency } from "../../utils/calculatePrice";
import Loader from "../../components/Loader";
import ConfirmationModal from "../../components/ConfirmationModal";

const VendorProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [editingStockId, setEditingStockId] = useState(null);
  const [stockValue, setStockValue] = useState("");

  const loadProducts = async () => {
    setLoading(true);
    try {
      const res = await getMyProductsApi();
      setProducts(res.data.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDelete = async () => {
    try {
      await deleteProductApi(deleteTarget);
      toast.success("Product deleted");
      loadProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not delete product");
    } finally {
      setDeleteTarget(null);
    }
  };

  const startEditStock = (product) => {
    setEditingStockId(product._id);
    setStockValue(product.quantity);
  };

  const saveStock = async (productId) => {
    try {
      const formData = new FormData();
      formData.append("quantity", stockValue);
      await updateProductApi(productId, formData);
      toast.success("Stock updated");
      setEditingStockId(null);
      loadProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update stock");
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="display-font mb-0">My products</h2>
        <Link to="/vendor/products/add" className="btn btn-brand">
          Add product
        </Link>
      </div>

      {products.length === 0 ? (
        <p className="text-muted-custom">You haven't added any products yet.</p>
      ) : (
        <Table responsive hover className="bg-white align-middle">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id}>
                <td>
                  <Image src={getImageUrl(p.mainImage)} width={40} height={40} rounded style={{ objectFit: "cover" }} />
                </td>
                <td>{p.name}</td>
                <td>{formatCurrency(p.price)}</td>
                <td style={{ width: 120 }}>
                  {editingStockId === p._id ? (
                    <div className="d-flex gap-1">
                      <Form.Control
                        size="sm"
                        type="number"
                        min="0"
                        value={stockValue}
                        onChange={(e) => setStockValue(e.target.value)}
                      />
                      <Button size="sm" className="btn-brand" onClick={() => saveStock(p._id)}>
                        ✓
                      </Button>
                    </div>
                  ) : (
                    <span onClick={() => startEditStock(p)} style={{ cursor: "pointer" }} title="Click to edit">
                      {p.quantity}
                    </span>
                  )}
                </td>
                <td>
                  <Badge bg={p.isAvailable ? "success" : "secondary"}>
                    {p.isAvailable ? "Available" : "Unavailable"}
                  </Badge>
                </td>
                <td className="text-end">
                  <Link to={`/vendor/products/edit/${p._id}`} className="btn btn-sm btn-outline-secondary me-2">
                    Edit
                  </Link>
                  <Button size="sm" variant="outline-danger" onClick={() => setDeleteTarget(p._id)}>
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
        title="Delete this product?"
        message="This action cannot be undone."
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export default VendorProducts;
