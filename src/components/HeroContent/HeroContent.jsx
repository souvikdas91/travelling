"use client";

import React from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { Container, Grid, Box, Typography, Button } from "@mui/material";
import styles from "./HeroContent.module.css";
import Plane from "../Plane/Plane";

export default function HeroContent() {
  return (
    <Container maxWidth="lg" className={styles.container}>
      <Grid container spacing={4} sx={{ alignItems: "center" }} className={styles.gridContainer}>
        {/* Left Column: Headline and CTAs */}
        <Grid size={{ xs: 12, md: 6 }} className={styles.textContent}>
          <Typography component="span" className={styles.tagline}>
            Best Destinations around the world
          </Typography>
          
          <Typography variant="h1" className={styles.heading}>
            Travel,{" "}
            <span className={styles.highlight}>
              enjoy
              <svg
                className={styles.underlineSvg}
                viewBox="0 0 253 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M3 9C42.3333 4.33333 138.8 -2.6 250 9"
                  stroke="#e31b23" /* Using primary brand CTA red */
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            and live a new and full life
          </Typography>

          <Typography className={styles.description}>
            Built Wicket longer admire do barton vanity itself do in it.
            Preferred to sportsmen it engrossed listening. Park gate sell they
            west hard for the.
          </Typography>

          <Box className={styles.ctaWrapper}>
            <Button
              variant="contained"
              className={styles.ctaButton}
              disableElevation
              href="#destinations"
            >
              Find out more
            </Button>
            
            <button className={styles.playButtonWrapper} aria-label="Play Demo">
              <span className={styles.playCircle}>
                <Play size={18} fill="currentColor" stroke="currentColor" className={styles.playIcon} />
              </span>
              <span className={styles.playText}>Play Demo</span>
            </button>
          </Box>
        </Grid>

        {/* Right Column: Visual Traveller & Planes */}
        <Grid size={{ xs: 12, md: 6 }} className={styles.visualContent}>
          <Box className={styles.imageContainer}>
            {/* Soft decorative background glow */}
            <div className={styles.bgGlow} />
            
            {/* Traveller Illustration */}
            <div className={styles.travellerWrapper}>
              <Image
                src="/traveller.png"
                alt="Traveller Illustration"
                width={700}
                height={700}
                className={styles.travellerImage}
                priority
              />
            </div>

            {/* Floating Plane 1 */}
            <Plane className={`${styles.plane} ${styles.planeOne}`} />

            {/* Floating Plane 2 */}
            <Plane className={`${styles.plane} ${styles.planeTwo}`} />
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}
