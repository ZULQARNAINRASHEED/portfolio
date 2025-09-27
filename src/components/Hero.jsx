import React from "react";
import { Box, Typography, Button, Avatar, Stack } from "@mui/material";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";

export default function Hero() {
  return (
    <Box sx={{ py: 6, bgcolor: "linear-gradient(135deg, black, purple)" }}>
      <div className="container" style={{ display: "flex", gap: 28, alignItems: "center", flexWrap: "wrap" }}>
        <div className="hero-left">
          <Typography variant="h3" sx={{px:10, fontWeight: 800, mt: 1 }}>
           My Portfolio
          </Typography>
          <Typography variant="h6" sx={{ px:10,color: "primary.main", fontWeight: 800 }}>
            Hello 👋, My name is Malik Zulqarnain Rasheed
          </Typography>
          
          <Typography variant="h6" sx={{ px:10,color: "white", mt: 1 }}>
            I am a Frontend Developer • React & Vite • UI enthusiast
          </Typography>

          <Stack direction="row" spacing={4} sx={{px:25, mt: 3 }}>
            <Button variant="outlined" component="a" href="/projects">All Projects</Button>
            <Button startIcon={<GitHubIcon />} component="a" href="https://github.com/zulqarnainrasheed2008" size="small">GitHub</Button>
           
          </Stack>
        </div>

        <div 
  className="hero-right" 
  style={{ 
    flex: 1, 
    display: "flex", 
    justifyContent: "flex-end", 
    alignItems: "center",
    paddingRight: "2rem"
  }}
>
  <Avatar
    alt="profile"
    src="public/images/zulqarnain.jpg"  // public folder ke liye sirf "/images/..." likho
    sx={{
      width: 220,
      height: 220,
      borderRadius: "50%", // circle look
      border: "3px solid #9c27b0", // purple accent border
      boxShadow: "0 8px 25px rgba(156,39,176,0.5)", // glow + depth
      transition: "transform 0.3s, box-shadow 0.3s",
      "&:hover": {
        transform: "scale(1.05)",
        boxShadow: "0 12px 35px rgba(156,39,176,0.8)"
      }
    }}
  />
</div>

      </div>
    </Box>
  );
}
