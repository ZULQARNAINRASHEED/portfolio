import React from "react";
import { Box } from "@mui/material";

export default function Layout({ children }) {
  return (
    <Box
      sx={{
        bgcolor: "black",
        color: "white",
        minHeight: "100vh",
        width: "100vw",
        m: 0,
        p: 0,
      }}
    >
      {children}
    </Box>
  );
}
