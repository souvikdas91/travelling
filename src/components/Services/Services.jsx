"use client";

import React from "react";
import { Container, Box, Typography, Grid } from "@mui/material";
import { CloudSun, Plane, Calendar, Settings } from "lucide-react";
import styles from "./Services.module.css";

export default function Services() {
  const servicesList = [
    {
      id: "weather",
      icon: <CloudSun size={40} className={styles.icon} />,
      title: "Calculated Weather",
      description: "Built Wicket longer admire do barton vanity itself do in it.",
      isActive: false,
    },
    {
      id: "flights",
      icon: <Plane size={40} className={`${styles.icon} ${styles.planeIcon}`} />,
      title: "Best Flights",
      description: "Engrossed listening. Park gate sell they west hard for the.",
      isActive: true, // This is the active card in the Figma spec
    },
    {
      id: "events",
      icon: <Calendar size={40} className={styles.icon} />,
      title: "Local Events",
      description: "Barton vanity itself do in it. Preferd to men it engrossed listening.",
      isActive: false,
    },
    {
      id: "customization",
      icon: <Settings size={40} className={styles.icon} />,
      title: "Customization",
      description: "We deliver outsourced aviation services for military customers.",
      isActive: false,
    },
  ];

  return (
    <section className={styles.servicesSection} id="services">
      <Container maxWidth="lg" className={styles.container}>
        {/* Decorative Grid of Plus Signs */}
        <div className={styles.plusGrid} aria-hidden="true">
          {Array.from({ length: 24 }).map((_, index) => (
            <span key={index} className={styles.plusSign}>
              +
            </span>
          ))}
        </div>

        {/* Section Header */}
        <Box className={styles.headerBox}>
          <Typography component="span" className={styles.subtitle}>
            CATEGORY
          </Typography>
          <Typography variant="h2" className={styles.title}>
            We Offer Best Services
          </Typography>
        </Box>

        {/* Responsive Grid Layout */}
        <Grid container spacing={4} className={styles.gridContainer}>
          {servicesList.map((service) => (
            <Grid
              key={service.id}
              size={{ xs: 12, sm: 6, md: 3 }}
              className={styles.gridItem}
            >
              <div
                className={`${styles.serviceCard} ${
                  service.isActive ? styles.activeCard : ""
                }`}
              >
                {/* Active Card bottom-left background accent box */}
                {service.isActive && <div className={styles.activeBgAccent} />}

                {/* Main Card Content */}
                <div className={styles.cardContent}>
                  <div className={styles.iconContainer}>
                    <div className={styles.iconBlob} />
                    <div className={styles.iconIcon}>{service.icon}</div>
                  </div>

                  <Typography variant="h3" className={styles.cardTitle}>
                    {service.title}
                  </Typography>

                  <Typography className={styles.cardDescription}>
                    {service.description}
                  </Typography>
                </div>
              </div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </section>
  );
}
