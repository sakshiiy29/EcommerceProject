import React from "react";
import ProductForm from "../../components/ProductForm";

const AddProduct = () => (
  <div>
    <h2 className="display-font mb-4">Add product</h2>
    <ProductForm redirectTo="/vendor/products" />
  </div>
);

export default AddProduct;
