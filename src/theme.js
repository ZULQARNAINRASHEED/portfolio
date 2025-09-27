import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#1e1e1f", // page background
      paper: "#232325",   // card bg
    },
    primary: {
      main: "#7c4dff", // purple accent
    },
    text: {
      primary: "#eaeaea",
      secondary: "#bdbdbd",
    },
  },
  typography: {
    fontFamily: "'Inter', sans-serif",
  },
});

export default theme;
