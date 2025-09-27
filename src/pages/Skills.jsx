import React from "react";
import { Box, Typography, Grid } from "@mui/material";

export default function Skills() {
  const skillGroups = {
    "Frontend": ["HTML", "CSS", "JavaScript", "React", "MUI", "Tailwind CSS"],
    "Tools": ["Git", "VSCode", "Vite"],
    "Design": ["Figma (basic)", "Responsive Design"]
  };

  return (
    <Box sx={{ py: 8, bgcolor: "linear-gradient(135deg, black, purple)", minHeight: "100vh" }}>
      <Typography
        variant="h4"
        sx={{ mb: 6, color: "white", fontWeight: 700, textAlign: "center" }}
      >
        My Skills
      </Typography>

      <Grid 
        container 
        spacing={4} 
        justifyContent="center"  // center align cards
      >
        {Object.entries(skillGroups).map(([group, items]) => (
          <Grid item xs={12} sm={6} md={4} key={group} sx={{ display: "flex", justifyContent: "center" }}>
            <Box
              sx={{
                width: "100%",
                maxWidth: 300,
                p: 4,
                bgcolor: "#e80e9cff",
                borderRadius: 3,
                boxShadow: "0 4px 15px rgba(249, 0, 112, 0.89)",
                transition: "transform 0.3s, box-shadow 0.3s",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: "0 8px 25px rgba(251, 3, 102, 0.99)"
                }
              }}
            >
              <Typography
                variant="h6"
                sx={{ mb: 2, color: "#fff", fontWeight: 600, textAlign: "center" }}
              >
                {group}
              </Typography>
              {items.map(it => (
                <Typography
                  key={it}
                  variant="body2"
                  sx={{ color: "#ccc", mb: 0.8, textAlign: "center" }}
                >
                  • {it}
                </Typography>
              ))}
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
