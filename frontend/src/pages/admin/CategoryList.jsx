import React, { useEffect, useState } from "react";
import { Table, Badge, Button, Image } from "react-bootstrap";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { getAllCategoriesApi, deleteCategoryApi, updateCategoryStatusApi } from "../../api/categoryApi";
import { getImageUrl } from "../../utils/getImageUrl";
import Loader from "../../components/Loader";
import ConfirmationModal from "../../components/ConfirmationModal";

const CategoryList = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadCategories = async () => {
    setLoading(true);
    try {
      const res = await getAllCategoriesApi();
      setCategories(res.data.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleToggleStatus = async (category) => {
    try {
      await updateCategoryStatusApi(category._id, !category.isActive);
      toast.success("Category status updated");
      loadCategories();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update status");
    }
  };

  const handleDelete = async () => {
    try {
      await deleteCategoryApi(deleteTarget);
      toast.success("Category deleted");
      loadCategories();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not delete category");
    } finally {
      setDeleteTarget(null);
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="display-font mb-0">Categories</h2>
        <Link to="/admin/categories/add" className="btn btn-brand">
          Add category
        </Link>
      </div>

      <Table responsive hover className="bg-white align-middle">
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {categories.map((c) => (
            <tr key={c._id}>
              <td>
                <Image src={getImageUrl(c.categoryImage)} width={40} height={40} rounded style={{ objectFit: "cover" }} />
              </td>
              <td>{c.categoryName}</td>
              <td>
                <Badge bg={c.isActive ? "success" : "secondary"}>
                  {c.isActive ? "Active" : "Inactive"}
                </Badge>
              </td>
              <td className="text-end">
                <Button size="sm" variant="outline-secondary" className="me-2" onClick={() => handleToggleStatus(c)}>
                  {c.isActive ? "Deactivate" : "Activate"}
                </Button>
                <Button size="sm" variant="outline-danger" onClick={() => setDeleteTarget(c._id)}>
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <ConfirmationModal
        show={!!deleteTarget}
        title="Delete this category?"
        message="Products using this category will be affected."
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export default CategoryList;
