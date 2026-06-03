import React from "react";
import Image from "next/image";
import { Container, Box, Typography, Grid } from "@mui/material";
import { Navigation } from "lucide-react";
import styles from "./Destinations.module.css";

export default function Destinations() {
  const destinations = [
    {
      id: "europe",
      image: "/images/europe.png",
      title: "Full Europe",
      price: "$15k",
      duration: "28 Days Trip",
    },
    {
      id: "rome",
      image: "/images/rome.png",
      title: "Rome, Italy",
      price: "$5,42k",
      duration: "10 Days Trip",
    },
    {
      id: "london",
      image: "/images/london.png",
      title: "London, UK",
      price: "$4.2k",
      duration: "12 Days Trip",
    },
  ];

  return (
    <section className={styles.destinationsSection} id="destinations">
      <Container maxWidth="lg" className={styles.container}>
        {/* Section Header */}
        <Box className={styles.headerBox}>
          <Typography component="span" className={styles.subtitle}>
            Top Selling
          </Typography>
          <Typography variant="h2" className={styles.title}>
            Top Destinations
          </Typography>
        </Box>

        {/* Responsive Grid Layout */}
        <Grid container spacing={4} className={styles.gridContainer}>
          {destinations.map((destination) => (
            <Grid
              key={destination.id}
              size={{ xs: 12, sm: 6, md: 4 }}
              className={styles.gridItem}
            >
              <div className={styles.destinationCard}>
                <div className={styles.imageWrapper}>
                  <Image
                    src={destination.image}
                    alt={destination.title}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                  />
                </div>
                <div className={styles.cardContent}>
                  <div className={styles.cardHeader}>
                    <Typography className={styles.destinationTitle}>
                      {destination.title}
                    </Typography>
                    <Typography className={styles.destinationPrice}>
                      {destination.price}
                    </Typography>
                  </div>
                  <div className={styles.cardFooter}>
                    <Navigation size={20} className={styles.navIcon} />
                    <Typography className={styles.duration}>
                      {destination.duration}
                    </Typography>
                  </div>
                </div>
              </div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </section>
  );
}
