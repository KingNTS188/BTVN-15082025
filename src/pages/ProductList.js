import React, { useEffect, useState } from "react";
import { Grid, CircularProgress } from "@mui/material";
import ProductCard from "../pages/ProductCard";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <CircularProgress sx={{ display: "block", m: "auto" }} />;

  return (
    <Grid container justifyContent="center">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </Grid>
  );
}

export default ProductList;
