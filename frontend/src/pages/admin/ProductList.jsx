import React, { useEffect, useState } from "react";
import { Table, Badge, Button, Image } from "react-bootstrap";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { getAllProductsApi, deleteProductApi } from "../../api/productApi";
import { getImageUrl } from "../../utils/getImageUrl";
import { formatCurrency } from "../../utils/calculatePrice";
import Loader from "../../components/Loader";
import ConfirmationModal from "../../components/ConfirmationModal";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const res = await getAllProductsApi({ limit: 100 });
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

  if (loading) return <Loader />;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="display-font mb-0">Products</h2>
        <Link to="/admin/products/add" className="btn btn-brand">
          Add product
        </Link>
      </div>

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
              <td>{p.quantity}</td>
              <td>
                <Badge bg={p.isAvailable ? "success" : "secondary"}>
                  {p.isAvailable ? "Available" : "Unavailable"}
                </Badge>
              </td>
              <td className="text-end">
                <Button size="sm" variant="outline-danger" onClick={() => setDeleteTarget(p._id)}>
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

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

export default ProductList;
