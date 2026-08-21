import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductByIdApi } from "../../api/productApi";
import ProductForm from "../../components/ProductForm";
import Loader from "../../components/Loader";

const EditProduct = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProductByIdApi(id)
      .then((res) => setProduct(res.data.data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader />;
  if (!product) return <p>Product not found.</p>;

  return (
    <div>
      <h2 className="display-font mb-4">Edit product</h2>
      <ProductForm product={product} redirectTo="/vendor/products" />
    </div>
  );
};

export default EditProduct;
