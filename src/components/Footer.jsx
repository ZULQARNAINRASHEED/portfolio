import React from "react";
import { Box, Typography, IconButton, Stack } from "@mui/material";
import { GitHub, LinkedIn, Twitter, Email } from "@mui/icons-material";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        borderTop: "1px solid rgba(255,255,255,0.1)",
        mt: 6,
        py: 4,
        px: 2,
        textAlign: "center",
        background: "linear-gradient(135deg, #0d0d0d, #1a0026)", // dark purple + black gradient
      }}
    >
      <Typography variant="body2" sx={{ color: "white", mb: 1 }}>
        © {new Date().getFullYear()} Zulqarnain Rasheed — Built with React, Vite & MUI
      </Typography>

      {/* Social Icons */}
      <Stack direction="row" justifyContent="center" spacing={2} sx={{ mb: 1 }}>
        <IconButton
          component="a"
          href="https://github.com/yourusername"
          target="_blank"
          rel="noopener noreferrer"
          sx={{ color: "white" }}
        >
          <GitHub />
        </IconButton>
        <IconButton
          component="a"
          href="https://linkedin.com/in/yourusername"
          target="_blank"
          rel="noopener noreferrer"
          sx={{ color: "white" }}
        >
          <LinkedIn />
        </IconButton>
        <IconButton
          component="a"
          href="https://twitter.com/yourusername"
          target="_blank"
          rel="noopener noreferrer"
          sx={{ color: "white" }}
        >
          <Twitter />
        </IconButton>
        <IconButton
          component="a"
          href="mailto:example@email.com"
          sx={{ color: "white" }}
        >
          <Email />
        </IconButton>
      </Stack>

      <Typography variant="caption" sx={{ color: "gray.300" }}>
        Designed & Presented by <b>Malik Zulqarnain Rasheed</b>
      </Typography>
    </Box>
  );
}
