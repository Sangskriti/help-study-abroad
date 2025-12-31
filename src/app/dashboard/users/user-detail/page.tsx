"use client";

import { api } from "@/src/lib/axios";
import { useEffect, useState } from "react";
import { Typography, Button, Stack } from "@mui/material";
import Link from "next/link";

// 1️⃣ Define User type
interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  company?: {
    name: string;
  };
  // add other fields from your API if needed
}

// 2️⃣ Define props type
interface UserDetailProps {
  params: {
    id: string;
  };
}

export default function UserDetail({ params }: UserDetailProps) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    api.get<User>(`/users/${params.id}`).then((res) => setUser(res.data));
  }, [params.id]);

  if (!user) return <Typography>Loading...</Typography>;

  return (
    <Stack spacing={2}>
      <Typography variant="h5">
        {user.firstName} {user.lastName}
      </Typography>
      <Typography>Email: {user.email}</Typography>
      <Typography>Company: {user.company?.name || "N/A"}</Typography>

      {/* 3️⃣ Wrap Button in Link for Next.js + MUI */}
      <Link href="/dashboard/users">Dashboard</Link>
        <Button variant="contained" component="a">
          Back
        </Button>
    </Stack>
  );
}
