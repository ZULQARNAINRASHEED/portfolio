import React, { useState } from "react";
import { Box, Typography, TextField, Button, Alert } from "@mui/material";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // ✅ prevent page reload
    setSubmitted(true); // show success message
    setFormData({ name: "", email: "", message: "" }); // clear form
  };

  return (
    <Box sx={{ bgcolor: "linear-gradient(135deg, black, purple)", color: "white", minHeight: "100vh", p: 4 }}>
      <Typography variant="h3" sx={{ mb: 4, textAlign: "center", fontWeight: 700 }}>
        Contact Me
      </Typography>

      <Box 
        component="form" 
        onSubmit={handleSubmit} 
        sx={{
          maxWidth: 500,
          mx: "auto",
          display: "flex",
          flexDirection: "column",
          gap: 3
        }}
      >
        <TextField
          label="Name"
          name="name"
          variant="filled"
          value={formData.name}
          onChange={handleChange}
          fullWidth
          InputProps={{ sx: { bgcolor:  "#e80e9cff", color: "white" } }}
          InputLabelProps={{ sx: { color: "#ccc" } }}
        />
        <TextField
          label="Email"
          name="email"
          type="email"
          variant="filled"
          value={formData.email}
          onChange={handleChange}
          fullWidth
          InputProps={{ sx: { bgcolor:  "#e80e9cff", color: "white" } }}
          InputLabelProps={{ sx: { color: "#ccc" } }}
        />
        <TextField
          label="Message"
          name="message"
          multiline
          rows={4}
          variant="filled"
          value={formData.message}
          onChange={handleChange}
          fullWidth
          InputProps={{ sx: { bgcolor:  "#e80e9cff", color: "white" } }}
          InputLabelProps={{ sx: { color: "#ccc" } }}
        />

        <Button
          type="submit"
          variant="contained"
          sx={{
            bgcolor: "#ff4d4f",
            "&:hover": { bgcolor: "#ff7875", transform: "scale(1.05)" },
            py: 1.5,
            fontWeight: 600
          }}
        >
          Send Message
        </Button>

        {/* ✅ Success message below form */}
        {submitted && (
          <Alert 
            severity="success" 
            sx={{ mt: 2, bgcolor: "#1e1e1e", color: "#fff" }}
            onClose={() => setSubmitted(false)}
          >
            Thank you! Your message has been sent.
          </Alert>
        )}
      </Box>

      <Typography variant="body1" sx={{ mt: 6, textAlign: "center", color: "#ccc" }}>
        Or you can reach me directly at: <a href="mailto:example@email.com" style={{ color: "#ff4d4f", textDecoration: "none" }}>zulqarnainrasheed2008@email.com</a>
      </Typography>
    </Box>
  );
}
