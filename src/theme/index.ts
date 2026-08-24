import { createTheme } from "@mui/material/styles";
import { palette } from "./colors";
import { typography } from "./typography";
export const theme = createTheme({
  typography,
  direction: "rtl",
  palette,
});
