import React from "react";
import { Box, Typography, Grid } from "@mui/material";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  const projects = [
    { id: 1, title: "Project One", desc: "React website", image: "/images/concordia.jpg", url:"https://srveeyform.netlify.app/" },
    { id: 2, title: "Project Two", desc: "Shoes Store", image: "/images/food-club.jpg", url:"https://shoees-storees.netlify.app/" },
    { id: 3, title: "Project Three", desc: "Tic-Tac-Toe", image: "/images/Shoe-Store.jpg", url:"https://tiictactoeee.netlify.app/" },
    { id: 4, title: "Project Four", desc: "Todos", image: "/images/Survey-Form.jpg", url:"https://toodoossapp.netlify.app" },
    { id: 5, title: "Project Five", desc: "Foodies Club", image: "/images/Tic-Tac-Toe.jpg", url:"https://foodiies-hub.netlify.app/" },
    { id: 6, title: "Project Six", desc: "College", image: "/images/Todo-list.jpg", url:"https://concordiacollegge.netlify.app/" },
  ];

  return (
    <Box
      sx={{
        py: { xs: 4, sm: 6, md: 8 },
        px: { xs: 2, sm: 3, md: 5 },
        width: "100vw", // full width background
        bgcolor: "#121212",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <Typography
        variant="h4"
        sx={{
          mb: { xs: 3, sm: 5 },
          color: "white",
          fontWeight: 700,
          textAlign: "center",
          fontSize: { xs: "1.5rem", sm: "2rem", md: "2.5rem" },
        }}
      >
        All Projects
      </Typography>

      <Grid container spacing={3} justifyContent="center">
        {projects.map((p) => (
          <Grid item xs={12} sm={6} md={4} key={p.id}>
            <ProjectCard {...p} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
