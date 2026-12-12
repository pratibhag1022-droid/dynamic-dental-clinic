"use client";

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#70cad2",
      dark: "#2b337d",
      light: "#e0f7fa",
      contrastText: "#fbfbfb",
    },
    secondary: {
      main: "#3fbbc0",
      dark: "#121f38",
      contrastText: "#ffffff",
    },
    text: {
      primary: "#212121",
      secondary: "#717171",
    },
    background: {
      default: "#ffffff",
      paper: "#ffffff",
    },
  },
  typography: {
    fontFamily:
      '"Cabin", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    h1: {
      fontFamily:
        '"Cabin", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      fontWeight: 700,
    },
    h2: {
      fontFamily:
        '"Cabin", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      fontWeight: 700,
    },
    h5: {
      fontFamily:
        '"Cabin", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    },
  },
  shape: {
    borderRadius: 4,
  },
});

export default theme;
