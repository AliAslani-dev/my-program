import { ButtonSize, ButtonColorType } from "./Button.types";
import { ButtonVariant } from "./Button.types";
// ============ SIZE CONFIG ============
export const SIZE_CONFIG = {
  large: {
    height: 48,
    padding: "12px 24px",
    borderRadius: 8,
    fontSize: 16,
    iconSize: 20,
  },
  medium: {
    height: 40,
    padding: "8px 20px",
    borderRadius: 8,
    fontSize: 14,
    iconSize: 18,
  },
  small: {
    height: 32,
    padding: "4px 16px",
    borderRadius: 6,
    fontSize: 12,
    iconSize: 16,
  },
  xsmall: {
    height: 24,
    padding: "0px 12px",
    borderRadius: 6,
    fontSize: 12,
    iconSize: 14,
  },
  xxsmall: {
    height: 20,
    padding: "0px 8px",
    borderRadius: 4,
    fontSize: 10,
    iconSize: 12,
  },
} as const;

// ============ COLOR HELPERS ============
export const getColor = (
  theme: any,
  colorType: ButtonColorType,
  variant: ButtonVariant,
) => {
  const palette = theme.palette[colorType] || theme.palette.primary;
  const mainColor = palette.main || "#1976d2";

  return {
    main: mainColor,
    light: palette.light || mainColor,
    dark: palette.dark || mainColor,
    hover: variant === "solid" ? palette.dark || mainColor : mainColor,
  };
};

// ============ TYPOGRAPHY VARIANT ============
export const getTypographyVariant = (size: ButtonSize) => {
  const map = {
    large: "buttonL",
    medium: "buttonM",
    small: "buttonS",
    xsmall: "caption16",
    xxsmall: "overline20",
  } as const;

  return map[size] || "buttonM";
};
