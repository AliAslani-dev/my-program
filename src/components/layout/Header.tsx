"use client";

import * as React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import {Button} from "@/components/ui/button";

const navItems = [
  { label: "خانه", href: "/" },
  { label: "درباره ما", href: "/about" },
  { label: "دوره‌ها", href: "/courses" },
  { label: "تماس با ما", href: "/contact" },
];

export default function Header() {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: "background.paper",
          color: "text.primary",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Toolbar
          sx={{
            justifyContent: "space-between",
            minHeight: { xs: 64, md: 80 },
            px: { xs: 2, sm: 3, md: 6 },
          }}
        >
          {/* لوگو */}
          <Typography variant="h6" >
            منتور
          </Typography>

          {/* منوی دسکتاپ */}
          {isDesktop && (
            <Box sx={{ display: "flex", gap: 4 }}>
              {navItems.map((item) => (
                <Button
                  key={item.href}
                  variant="ghost"
                  colorType="primary"
                  size="medium"
                  href={item.href}
                >
                  {item.label}
                </Button>
              ))}
            </Box>
          )}

          {/* دکمه ورود / دکمه منو */}
          {isDesktop ? (
            <Button
              variant="solid"
              colorType="primary"
              size="medium"
              href="/auth"
            >
              ورود / ثبت‌نام
            </Button>
          ) : (
            <IconButton 
              onClick={() => setOpen(true)} 
              aria-label="باز کردن منو"
              sx={{ color: "text.primary" }}
            >
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* منوی موبایل */}
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 280, p: 2 }} role="presentation">
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 3,
            }}
          >
            <Typography variant="h6" >
              منتور
            </Typography>
            <IconButton 
              onClick={() => setOpen(false)} 
              aria-label="بستن منو"
              sx={{ color: "text.primary" }}
            >
              <CloseIcon />
            </IconButton>
          </Box>

          <List sx={{ mb: 2 }}>
            {navItems.map((item) => (
              <ListItemButton
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                sx={{ borderRadius: 1 }}
              >
                <ListItemText primary={item.label} />
              </ListItemButton>
            ))}
          </List>

          <Button
            variant="ghost"
            colorType="secondary"
          
            fullWidth
            size="medium"
            href="/auth"
          >
            ورود / ثبت‌نام
          </Button>
        </Box>
      </Drawer>
    </>
  );
}