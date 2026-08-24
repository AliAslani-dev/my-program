import localFont from "next/font/local";

export const iranYekan = localFont({
  src: [
    {
      path: "../../public/fonts/IRANYekanX-UltraLight.ttf",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../public/fonts/IRANYekanX-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/IRANYekanX-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/IRANYekanX-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/IRANYekanX-Black.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-iran-yekan",
  display: "swap",
});
