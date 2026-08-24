import { ButtonProps as MuiButtonProps } from "@mui/material";

export type ButtonVariant = "solid" | "ghost" | "outlined";
export type ButtonSize = "large" | "medium" | "small" | "xsmall" | "xxsmall";
export type ButtonColorType = "primary" | "secondary"; 

export interface ButtonProps extends Omit<MuiButtonProps, "variant" | "color" | "size"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  colorType?: ButtonColorType;
  fullWidth?: boolean;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  isLoading?: boolean;
  loadingText?: string;
}