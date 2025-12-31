"use client";

import { Button, Typography, Stack } from "@mui/material";
import Link from "next/link";

export default function Dashboard() {
  return (
    <>
      <Typography variant="h4" gutterBottom align="center">
        Dashboard
      </Typography>

      <Stack
        direction="row"
        spacing={2}
        justifyContent="center"
        alignItems="center"
      >
        <Link href="/dashboard/users">
          <Button variant="contained">Users</Button>
        </Link>

        <Link href="/dashboard/products">
          <Button variant="contained">Products</Button>
        </Link>
      </Stack>
    </>
  );
}
