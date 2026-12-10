import { alpha, createTheme } from "@mui/material/styles";

export const brand = {
  bg: "#080812",
  navy: "#0B1020",
  red: "#FF173D",
  purple: "#8A19FF",
  blue: "#075BFF",
  cyan: "#00C8F0",
  yellow: "#FFB900",
  white: "#FFFFFF",
  muted: "#A3A9C9",
  ink: "#0A0A12",
  green: "#22D39A",
};

export const neonGradient = `linear-gradient(135deg, ${brand.red}, ${brand.purple}, ${brand.blue})`;

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: brand.yellow,
      light: "#FFD166",
      dark: "#D99D00",
      contrastText: brand.ink,
    },
    secondary: {
      main: brand.cyan,
      contrastText: brand.ink,
    },
    success: {
      main: brand.green,
    },
    error: {
      main: brand.red,
    },
    background: {
      default: brand.bg,
      paper: brand.navy,
    },
    text: {
      primary: brand.white,
      secondary: brand.muted,
    },
    divider: alpha(brand.muted, 0.18),
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: '"IBM Plex Sans Variable", "IBM Plex Sans Arabic", sans-serif',
    h1: {
      fontFamily: '"Cairo Variable", sans-serif',
      fontWeight: 800,
      letterSpacing: "-0.05em",
      lineHeight: 1.15,
    },
    h2: {
      fontFamily: '"Cairo Variable", sans-serif',
      fontSize: "1.75rem",
      fontWeight: 700,
      lineHeight: 1.4,
    },
    h4: {
      fontFamily: '"Cairo Variable", sans-serif',
      fontWeight: 700,
      letterSpacing: "-0.01em",
    },
    h5: {
      fontWeight: 600,
    },
    subtitle1: {
      lineHeight: 1.8,
    },
    overline: {
      fontWeight: 600,
      letterSpacing: "0.15em",
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { colorScheme: "dark" },
        "::selection": { backgroundColor: brand.yellow, color: brand.ink },
        ":focus-visible": {
          outline: `2px solid ${brand.yellow}`,
          outlineOffset: 4,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: "none" },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 8, fontWeight: 500 },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: "#20263D",
          color: brand.white,
          border: `1px solid ${alpha(brand.muted, 0.2)}`,
        },
      },
    },
    MuiSnackbarContent: {
      styleOverrides: {
        root: {
          backgroundColor: "#20263D",
          color: brand.white,
          border: `1px solid ${alpha(brand.yellow, 0.4)}`,
        },
      },
    },
  },
});

export default theme;
