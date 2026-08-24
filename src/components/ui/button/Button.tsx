import React from "react";
import { CircularProgress, Stack } from "@mui/material";
import { StyledButton } from "./Button.styles";
import { ButtonProps } from "./Button.types";

const Button: React.FC<ButtonProps> = ({
  variant = "solid",
  size = "medium",
  colorType = "primary",
  fullWidth = false,
  startIcon,
  endIcon,
  children,
  isLoading = false,
  loadingText,
  disabled,
  ...props
}) => {
  const isDisabled = disabled || isLoading;

  const showStartIcon = !isLoading && startIcon;
  const showEndIcon = !isLoading && endIcon;

  return (
    <StyledButton
      customVariant={variant}
      customSize={size}
      colorType={colorType}
      fullWidth={fullWidth}
      disabled={isDisabled}
      startIcon={showStartIcon}
      endIcon={showEndIcon}
      {...props}
    >
      {isLoading ? (
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <CircularProgress size={20} sx={{ color: "currentColor" }} />
          <span>{loadingText || children}</span>
        </Stack>
      ) : (
        children
      )}
    </StyledButton>
  );
};

export default Button;
