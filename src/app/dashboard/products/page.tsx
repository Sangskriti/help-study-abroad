"use client";

import { useProductStore } from "@/src/store/productStore";
import { useEffect } from "react";
import { Card, CardContent, Typography, Stack } from "@mui/material";
import Link from "next/link";

// Product type
interface Product {
  _id: string;
  title: string;
  description?: string;
  price: number;
}

export default function ProductsPage() {
  const { products, fetchProducts } = useProductStore();

  useEffect(() => {
    fetchProducts(0);
  }, [fetchProducts]);

  return (
    <Stack
      direction={{ xs: "column", md: "row" }}
      spacing={2}
      flexWrap="wrap"
    >
      {products.map((p,index) => (
        <Card
          key={p._id || index}
          sx={{ flex: "1 0 30%", minWidth: 250 }} // responsive width
        >
          <CardContent>
            <Typography variant="h6">
              <Link href="/dashboard/products"></Link>
                <a>{p.title}</a>
            </Typography>
            <Typography>₹{p.price}</Typography>
          </CardContent>
        </Card>
      ))}
    </Stack>
  );
}
