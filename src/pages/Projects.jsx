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
        py: 8,
        px: 3,
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center", // center horizontally
        justifyContent: "center", // center vertically if needed
      }}
    >
      <Typography
        variant="h4"
        sx={{ mb: 5, color: "white", fontWeight: 700, textAlign: "center" }}
      >
        All Projects
      </Typography>

      <Grid
        container
        spacing={4}
        justifyContent="center" // projects grid centered
      >
        {projects.map((p) => (
          <Grid
            item
            xs={12}
            sm={6}
            md={4}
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
    </Box>
  );
}
