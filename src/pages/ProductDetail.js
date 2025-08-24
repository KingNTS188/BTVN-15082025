import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  CircularProgress,
  Button,
} from "@mui/material";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product)
    return <CircularProgress sx={{ display: "block", m: "auto" }} />;

  return (
    <Card sx={{ maxWidth: 600, m: "auto", p: 2 }}>
      <CardMedia
        component="img"
        height="400"
        image={product.image}
        alt={product.title}
        sx={{ objectFit: "contain", p: 2 }}
      />
      <CardContent>
        <Typography variant="h5">{product.title}</Typography>
        <Typography variant="body1" color="text.secondary" sx={{ my: 2 }}>
          {product.description}
        </Typography>
        <Typography variant="h6">${product.price}</Typography>
        <Typography variant="subtitle2" sx={{ mt: 1 }}>
          Category: {product.category}
        </Typography>
        <Button variant="outlined" sx={{ mt: 2 }} component={Link} to="/">
          Quay lại
        </Button>
      </CardContent>
    </Card>
  );
}

export default ProductDetail;
