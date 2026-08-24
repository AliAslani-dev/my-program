import { styled } from "@mui/material/styles";
import MuiButton from "@mui/material/Button";
import { ButtonVariant, ButtonSize, ButtonColorType } from "./Button.types";
import { SIZE_CONFIG, getColor } from "./helpers";

interface StyledButtonProps {
  customVariant: ButtonVariant;
  customSize: ButtonSize;
  colorType: ButtonColorType;
}

export const StyledButton = styled(MuiButton, {
  shouldForwardProp: (prop) => 
    !["customVariant", "customSize", "colorType"].includes(prop as string),
})<StyledButtonProps>(({ theme, customVariant, customSize, colorType }) => {
  const config = SIZE_CONFIG[customSize];
  const colors = getColor(theme, colorType, customVariant);
  
  // Base styles (مشترک بین همه)
  const baseStyles = {
    height: config.height,
    minHeight: config.height,
    padding: config.padding,
    borderRadius: config.borderRadius,
    fontSize: config.fontSize,
    fontWeight: 600,
    lineHeight: 1,
    textTransform: "none" as const,
    transition: "all 200ms ease-in-out",
    fontFamily: theme.typography.fontFamily,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    "& .MuiButton-startIcon": {
      margin: 0,
    },
    "& .MuiButton-endIcon": {
      margin: 0,
    },
  };

  // ===== SOLID =====
  if (customVariant === "solid") {
    return {
      ...baseStyles,
      backgroundColor: colors.main,
      color: theme.palette.common.white,
      border: "none",
      "&:hover": {
        backgroundColor: colors.hover,
        boxShadow: theme.shadows[4],
      },
      "&:active": {
        backgroundColor: colors.dark,
        boxShadow: theme.shadows[2],
      },
      "&.Mui-disabled": {
        backgroundColor: theme.palette.action.disabledBackground,
        color: theme.palette.action.disabled,
        opacity: 0.6,
      },
    };
  }

  // ===== GHOST =====
  if (customVariant === "ghost") {
    return {
      ...baseStyles,
      backgroundColor: "transparent",
      color: colors.main,
      border: "none",
      "&:hover": {
        backgroundColor: `${colors.main}14`, // 8% opacity
      },
      "&:active": {
        backgroundColor: `${colors.main}28`, // 16% opacity
      },
      "&.Mui-disabled": {
        color: theme.palette.action.disabled,
        opacity: 0.5,
      },
    };
  }

  // ===== OUTLINED =====
  if (customVariant === "outlined") {
    return {
      ...baseStyles,
      backgroundColor: "transparent",
      color: colors.main,
      border: `2px solid ${colors.main}`,
      "&:hover": {
        backgroundColor: `${colors.main}14`,
        borderColor: colors.dark,
      },
      "&:active": {
        backgroundColor: `${colors.main}28`,
        borderColor: colors.dark,
      },
      "&.Mui-disabled": {
        color: theme.palette.action.disabled,
        borderColor: theme.palette.action.disabledBackground,
        opacity: 0.5,
      },
    };
  }

  return baseStyles;
});