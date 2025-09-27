import React from "react";
import Hero from "../components/Hero";
import ProjectCard from "../components/ProjectCard";
import { Box, Typography, Grid, Button } from "@mui/material";

export default function Home() {
  const projects = [
    { id: 1, title: "Project One", desc: "React website", image: "/images/concordia.jpg", url:"https://srveeyform.netlify.app/" },
    { id: 2, title: "Project Two", desc: "Shoes Store", image: "/images/food-club.jpg", url:"https://shoees-storees.netlify.app/" },
    { id: 3, title: "Project Three", desc: "Tic-Tac-Toe", image: "/images/Shoe-Store.jpg", url:"https://tiictactoeee.netlify.app/" },
    { id: 4, title: "Project Four", desc: "Todos", image: "/images/Survey-Form.jpg", url:"https://toodoossapp.netlify.app" },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Hero />

      {/* Featured Projects */}
      <Box sx={{ py: 6, px: 3, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Typography
          variant="h4"
          sx={{ mb: 4, fontWeight: 700, color: "white", textAlign: "center" }}
        >
          Featured Projects
        </Typography>

        <Grid container spacing={4} justifyContent="center">
          {projects.map((p) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={3}
              key={p.id}
              sx={{
                display: "flex",
                justifyContent: "center",
                transition: "transform 0.3s, box-shadow 0.3s",
                "&:hover": {
                  transform: "translateY(-8px) scale(1.03)",
                  boxShadow: "0 12px 25px rgba(0,0,0,0.4)",
                },
              }}
            >
              <ProjectCard
                title={p.title}
                desc={p.desc}
                image={p.image}
                url={p.url}
              />
            </Grid>
          ))}
        </Grid>

        <Box sx={{ mt: 4, display: "flex", justifyContent: "center" }}>
          <Button variant="contained" href="/projects" sx={{ fontWeight: 600 }}>
            View all projects
          </Button>
        </Box>
      </Box>

      {/* Skills Section */}
      <Box sx={{ py: 6, px: 3 }}>
        <Typography
          variant="h4"
          sx={{ mb: 4, fontWeight: 700, color: "white", textAlign: "center" }}
        >
          Skills
        </Typography>
        <Box
          sx={{
            display: "flex",
            gap: 1.5,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {["HTML", "CSS", "JavaScript", "React", "Vite", "MUI", "Git"].map((s) => (
            <Box
              key={s}
              sx={{
                px: 2.5,
                py: 0.8,
                bgcolor: "#1e1e1e",
                borderRadius: 2,
                boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
                transition: "all 0.3s",
                "&:hover": {
                  transform: "scale(1.05)",
                  bgcolor: "#333",
                },
              }}
            >
              <Typography variant="body2" sx={{ fontWeight: 600, color: "white" }}>
                {s}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
