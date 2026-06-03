"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { Box, Container, IconButton, Drawer, List, ListItem, Select, MenuItem, FormControl } from "@mui/material";
import styles from "./TopNav.module.css";

export default function TopNav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lang, setLang] = useState("EN");

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLangChange = (event) => {
    setLang(event.target.value);
  };

  const navItems = [
    { label: "Bookings", href: "#bookings" },
    { label: "Flights", href: "#flights" },
    { label: "Hotels", href: "#hotels" },
    { label: "Destinations", href: "#destinations" },
  ];

  return (
    <header className={styles.header}>
      <Container maxWidth="lg" className={styles.container}>
        <Box className={styles.navWrapper}>
          {/* Logo Section */}
          <Link href="/" className={styles.logoLink}>
            <div className={styles.logoContainer}>
              <span className={styles.logoText}>Jadoo</span>
              <div className={styles.logoDot} />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <Box className={styles.desktopNav}>
            {navItems.map((item) => (
              <Link key={item.label} href={item.href} className={styles.navLink}>
                {item.label}
              </Link>
            ))}
            <Link href="#login" className={styles.navLink}>
              Login
            </Link>
            
            <Link href="#signup" className={styles.signUpBtn}>
              Sign up
            </Link>

            {/* Language Selector */}
            <FormControl size="small" variant="standard" className={styles.langSelectContainer}>
              <Select
                value={lang}
                onChange={handleLangChange}
                IconComponent={(props) => <ChevronDown size={14} className={styles.chevronIcon} {...props} />}
                className={styles.langSelect}
                disableUnderline
              >
                <MenuItem value="EN">EN</MenuItem>
                <MenuItem value="FR">FR</MenuItem>
                <MenuItem value="ES">ES</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {/* Mobile Menu Icon */}
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={handleDrawerToggle}
            className={styles.menuButton}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </IconButton>
        </Box>
      </Container>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        classes={{ paper: styles.drawerPaper }}
        ModalProps={{ keepMounted: true }}
      >
        <Box className={styles.drawerHeader}>
          <div className={styles.logoContainer}>
            <span className={styles.logoText}>Jadoo</span>
            <div className={styles.logoDot} />
          </div>
          <IconButton onClick={handleDrawerToggle}>
            <X size={24} />
          </IconButton>
        </Box>
        
        <List className={styles.drawerList}>
          {navItems.map((item) => (
            <ListItem key={item.label} disablePadding>
              <Link href={item.href} className={styles.drawerLink} onClick={handleDrawerToggle}>
                {item.label}
              </Link>
            </ListItem>
          ))}
          <ListItem disablePadding>
            <Link href="#login" className={styles.drawerLink} onClick={handleDrawerToggle}>
              Login
            </Link>
          </ListItem>
          <ListItem disablePadding className={styles.drawerBtnWrapper}>
            <Link href="#signup" className={styles.drawerSignUpBtn} onClick={handleDrawerToggle}>
              Sign up
            </Link>
          </ListItem>
          <ListItem disablePadding className={styles.drawerLangWrapper}>
            <span className={styles.drawerLangLabel}>Language:</span>
            <Select
              value={lang}
              onChange={handleLangChange}
              className={styles.drawerLangSelect}
              variant="outlined"
              size="small"
            >
              <MenuItem value="EN">EN</MenuItem>
              <MenuItem value="FR">FR</MenuItem>
              <MenuItem value="ES">ES</MenuItem>
            </Select>
          </ListItem>
        </List>
      </Drawer>
    </header>
  );
}
