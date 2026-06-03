"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Container, Box, Typography, Grid, IconButton } from "@mui/material";
import { ChevronUp, ChevronDown } from "lucide-react";
import styles from "./Testimonials.module.css";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      text: "“On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.”",
      name: "Mike taylor",
      location: "Lahore, Pakistan",
      image: "https://ui-avatars.com/api/?name=Mike+Taylor&background=D0191D&color=fff",
    },
    {
      id: 2,
      text: "“On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.”",
      name: "Chris Thomas",
      location: "CEO of Red Button",
      image: "https://ui-avatars.com/api/?name=Chris+Thomas&background=14183E&color=fff",
    },
    {
      id: 3,
      text: "“Jadoo is simply the best travel agency I have ever used. Highly recommend their services for anyone planning a trip.”",
      name: "Sarah Jenkins",
      location: "London, UK",
      image: "https://ui-avatars.com/api/?name=Sarah+Jenkins&background=F1A501&color=fff",
    },
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[activeIndex];
  const nextTestimonial = testimonials[(activeIndex + 1) % testimonials.length];

  return (
    <section className={styles.testimonialsSection} id="testimonials">
      <Container maxWidth="lg" className={styles.container}>
        <Grid container spacing={6} sx={{ alignItems: "center" }}>
          {/* Left Column - Headings & Pagination Dots */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Box className={styles.headerBox}>
              <Typography component="span" className={styles.subtitle}>
                TESTIMONIALS
              </Typography>
              <Typography variant="h2" className={styles.title}>
                What people say about Us.
              </Typography>
            </Box>
            <div className={styles.dotsContainer}>
              {testimonials.map((_, index) => (
                <div
                  key={index}
                  className={`${styles.dot} ${
                    index === activeIndex ? styles.activeDot : ""
                  }`}
                  onClick={() => setActiveIndex(index)}
                />
              ))}
            </div>
          </Grid>

          {/* Right Column - Cards */}
          <Grid size={{ xs: 12, md: 7 }} className={styles.cardsColumn}>
            <div className={styles.cardsWrapper}>
              {/* Secondary Card (Behind) */}
              <div className={styles.secondaryCard}>
                <Typography className={styles.testimonialText}>
                  {nextTestimonial.text}
                </Typography>
                <Typography className={styles.authorName}>
                  {nextTestimonial.name}
                </Typography>
                <Typography className={styles.authorLocation}>
                  {nextTestimonial.location}
                </Typography>
              </div>

              {/* Primary Card (Front) */}
              <div className={styles.primaryCard}>
                <div className={styles.avatarWrapper}>
                   <Image
                      src={currentTestimonial.image}
                      alt={currentTestimonial.name}
                      fill
                      style={{ borderRadius: '50%' }}
                   />
                </div>
                <Typography className={styles.testimonialText}>
                  {currentTestimonial.text}
                </Typography>
                <Typography className={styles.authorNamePrimary}>
                  {currentTestimonial.name}
                </Typography>
                <Typography className={styles.authorLocationPrimary}>
                  {currentTestimonial.location}
                </Typography>
              </div>
            </div>

            {/* Vertical Pagination */}
            <div className={styles.verticalPagination}>
              <IconButton onClick={handlePrev} className={styles.paginationBtn}>
                <ChevronUp size={24} />
              </IconButton>
              <IconButton onClick={handleNext} className={styles.paginationBtnActive}>
                <ChevronDown size={24} />
              </IconButton>
            </div>
          </Grid>
        </Grid>
      </Container>
    </section>
  );
}
