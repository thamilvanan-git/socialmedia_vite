import React from "react";
import { Box } from "@mui/material";
import LoginForm from "./LoginForm";

function App() {
  const handleLogin = (credentials) => {
    console.log("User logged in:", credentials);
    alert(`Welcome, ${credentials.username}!`);
  };

  return (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="center"
      minHeight="100vh"
      bgcolor="#f5f5f5"
    >
      <LoginForm onSubmit={handleLogin} />
    </Box>
  );
}

export default App;
