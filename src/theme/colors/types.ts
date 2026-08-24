import "@mui/material/styles";

declare module "@mui/material/styles" {
  interface PaletteColor {
    secondary?: string;
    slider?: string;
    "100"?: string;
    "300"?: string;
    "500"?: string;
    "700"?: string;
    "900"?: string;
  }

  interface SimplePaletteColorOptions {
    secondary?: string;
    slider?: string;
    "100"?: string;
    "300"?: string;
    "500"?: string;
    "700"?: string;
    "900"?: string;
  }

  interface Palette {
    border: {
      default: string;
    };
  }

  interface PaletteOptions {
    border?: {
      default?: string;
    };
  }
}