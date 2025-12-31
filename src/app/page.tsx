"use client";

import { Button, TextField, Container, Typography, Box } from "@mui/material";
import { useState } from "react";
import axios, { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/src/store/authStore";

export default function LoginPage() {
  const [username, setUsername] = useState("emilys");
  const [password, setPassword] = useState("emilyspass");
  const router = useRouter();
  const login = useAuthStore((s) => s.login);

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "https://dummyjson.com/auth/login",
        {
          username,
          password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      login(res.data.token);
      router.replace("/dashboard");
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        console.error("LOGIN ERROR", error.response?.data || error.message);
        alert("Invalid username or password");
      } else {
        console.error("UNKNOWN ERROR", error);
        alert("Something went wrong");
      }
    }
  };

  return (
    <Container maxWidth="sm">
      <Box mt={10}>
        <Typography variant="h4" mb={3}>
          Admin Login
        </Typography>

        <TextField
          fullWidth
          label="Username"
          margin="normal"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <TextField
          fullWidth
          label="Password"
          type="password"
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button fullWidth variant="contained" onClick={handleLogin}>
          Login
        </Button>
      </Box>
    </Container>
  );
}
