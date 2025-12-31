"use client";

import { api } from "@/src/lib/axios";
import { useEffect, useState } from "react";
import { Typography, Button, Stack, Paper, Divider, Box, Chip } from "@mui/material";
import Link from "next/link";

// Product type
interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  image?: string; // Optional image field
}

// Props type
interface ProductDetailProps {
  params: {
    id: string;
  };
}

export default function ProductDetail({ params }: ProductDetailProps) {
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    api.get<Product>(`/products/${params.id}`).then((res) => setProduct(res.data));
  }, [params.id]);

  if (!product)
    return (
      <Typography variant="h6" sx={{ textAlign: "center", mt: 4 }}>
        Loading...
      </Typography>
    );

  return (
    <Paper
      elevation={3}
      sx={{
        maxWidth: 900,
        margin: "40px auto",
        p: { xs: 3, md: 5 },
        borderRadius: 3,
        bgcolor: "#fefefe",
      }}
    >
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={4}
        alignItems={{ md: "flex-start" }}
      >
        {/* Product Image */}
        {product.image && (
          <Box
            component="img"
            src={product.image}
            alt={product.title}
            sx={{
              width: { xs: "100%", md: 300 },
              height: { xs: "auto", md: 300 },
              objectFit: "cover",
              borderRadius: 2,
            }}
          />
        )}

        {/* Product Details */}
        <Stack spacing={2} flex={1}>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            {product.title}
          </Typography>

          <Chip
            label={`₹${product.price}`}
            color="primary"
            sx={{ fontSize: 18, fontWeight: 600, width: "fit-content" }}
          />

          <Divider />

          <Typography variant="body1" sx={{ lineHeight: 1.6, color: "#555" }}>
            {product.description}
          </Typography>

          <Link href="/dashboard/products" passHref>
            <Button
              variant="contained"
              component="a"
              sx={{
                alignSelf: "flex-start",
                mt: 2,
                background: "linear-gradient(90deg, #1976d2 0%, #42a5f5 100%)",
                "&:hover": { background: "linear-gradient(90deg, #1565c0 0%, #1e88e5 100%)" },
              }}
            >
              Back
            </Button>
          </Link>
        </Stack>
      </Stack>
    </Paper>
  );
}
