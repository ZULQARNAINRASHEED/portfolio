import React from "react";
import { Box, Typography } from "@mui/material";

export default function About() {
  return (
    <Box sx={{ bgcolor: "linear-gradient(135deg, black, purple)", color: "white", minHeight: "100vh", p: 4 }}>
      <Typography variant="h3" gutterBottom sx={{ mb: 3 }}>
        About Me
      </Typography>

      <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.8 }}>
        I am a passionate frontend developer with a strong focus on building modern, responsive, and interactive web applications. With hands-on experience in <strong>React</strong>, <strong>JavaScript</strong>, and modern UI libraries like <strong>MUI</strong> and <strong>Tailwind CSS</strong>, I craft websites that are not only visually appealing but also perform seamlessly across all devices.
      </Typography>

      <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.8 }}>
        My workflow involves using <strong>Vite</strong> for fast development builds and <strong>Git</strong> for version control, ensuring clean and maintainable code. I enjoy transforming designs into pixel-perfect implementations while maintaining a strong emphasis on user experience and accessibility.
      </Typography>

      <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.8 }}>
        I am constantly exploring new frontend technologies, staying up-to-date with the latest trends, and aiming to deliver solutions that are both innovative and scalable. Whether it’s building interactive dashboards, e-commerce platforms, or portfolio websites, I bring creativity and technical expertise to every project I work on.
      </Typography>

      <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
        If you are looking for a developer who can turn ideas into fully functional, beautiful web applications, I am always ready to take on exciting challenges and contribute to impactful projects.
      </Typography>
    </Box>
  );
}
