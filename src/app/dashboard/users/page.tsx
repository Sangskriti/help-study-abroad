"use client";

import { useUserStore } from "@/src/store/userStore";
import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Button,
} from "@mui/material";
import NextLink from "next/link";

interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
}

export default function UsersPage() {
  const { users, fetchUsers } = useUserStore();
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchUsers(0);
  }, [fetchUsers]);

 
  const filteredUsers = users.filter(
    (u) =>
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.firstName.toLowerCase().includes(search.toLowerCase()) ||
      u.lastName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <TextField
        label="Search User"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 2, mr: 2 }}
      />

      <Button variant="contained" onClick={() => fetchUsers(0, search)}>
        Search
      </Button>

      <Table sx={{ mt: 2 }}>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Phone</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {filteredUsers.map((u, index) => (
            <TableRow key={u._id || index}>
              <TableCell>
                <NextLink
                  href={`/dashboard/users/${u._id}`}
                  style={{ textDecoration: "none", color: "inherit" }}
                  passHref
                >
                  {u.firstName} {u.lastName}
                </NextLink>
              </TableCell>
              <TableCell>{u.email}</TableCell>
              <TableCell>{u.phone || "N/A"}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
}
