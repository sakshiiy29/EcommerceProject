import React, { useEffect, useState } from "react";
import { Table, Badge, Button, Image } from "react-bootstrap";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { getAllBrandsApi, deleteBrandApi, updateBrandStatusApi } from "../../api/brandApi";
import { getImageUrl } from "../../utils/getImageUrl";
import Loader from "../../components/Loader";
import ConfirmationModal from "../../components/ConfirmationModal";

const BrandList = () => {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadBrands = async () => {
    setLoading(true);
    try {
      const res = await getAllBrandsApi();
      setBrands(res.data.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBrands();
  }, []);

  const handleToggleStatus = async (brand) => {
    try {
      await updateBrandStatusApi(brand._id, !brand.isActive);
      toast.success("Brand status updated");
      loadBrands();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update status");
    }
  };

  const handleDelete = async () => {
    try {
      await deleteBrandApi(deleteTarget);
      toast.success("Brand deleted");
      loadBrands();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not delete brand");
    } finally {
      setDeleteTarget(null);
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="display-font mb-0">Brands</h2>
        <Link to="/admin/brands/add" className="btn btn-brand">
          Add brand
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
          {brands.map((b) => (
            <tr key={b._id}>
              <td>
                <Image src={getImageUrl(b.brandImage)} width={40} height={40} rounded style={{ objectFit: "cover" }} />
              </td>
              <td>{b.brandName}</td>
              <td>
                <Badge bg={b.isActive ? "success" : "secondary"}>
                  {b.isActive ? "Active" : "Inactive"}
                </Badge>
              </td>
              <td className="text-end">
                <Button size="sm" variant="outline-secondary" className="me-2" onClick={() => handleToggleStatus(b)}>
                  {b.isActive ? "Deactivate" : "Activate"}
                </Button>
                <Button size="sm" variant="outline-danger" onClick={() => setDeleteTarget(b._id)}>
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <ConfirmationModal
        show={!!deleteTarget}
        title="Delete this brand?"
        message="Products using this brand will be affected."
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export default BrandList;
