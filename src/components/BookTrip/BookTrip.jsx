import React from "react";
import Image from "next/image";
import { Container, Box, Typography, Grid } from "@mui/material";
import { Map, Car, CreditCard, Leaf, MapPin, Send, Building } from "lucide-react";
import styles from "./BookTrip.module.css";

export default function BookTrip() {
  const steps = [
    {
      id: "step1",
      icon: <Map size={24} color="#ffffff" />,
      color: "#F0BB1F",
      title: "Choose Destination",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.",
    },
    {
      id: "step2",
      icon: <Car size={24} color="#ffffff" />,
      color: "#006380",
      title: "Reach Airport on Selected Date",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.",
    },
    {
      id: "step3",
      icon: <CreditCard size={24} color="#ffffff" />,
      color: "#F15A2B",
      title: "Make Payment",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.",
    },
  ];

  return (
    <section className={styles.bookTripSection} id="book-trip">
      <Container maxWidth="lg" className={styles.container}>
        <Grid container spacing={6} sx={{ alignItems: "center" }}>
          {/* Left Column - Steps */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box className={styles.headerBox}>
              <Typography component="span" className={styles.subtitle}>
                Easy and Fast
              </Typography>
              <Typography variant="h2" className={styles.title}>
                Book your next trip in 3 easy steps
              </Typography>
            </Box>

            <div className={styles.stepsContainer}>
              {steps.map((step) => (
                <div key={step.id} className={styles.stepItem}>
                  <div className={styles.iconWrapper} style={{ backgroundColor: step.color }}>
                    {step.icon}
                  </div>
                  <div className={styles.stepContent}>
                    <Typography className={styles.stepTitle}>
                      {step.title}
                    </Typography>
                    <Typography className={styles.stepDescription}>
                      {step.description}
                    </Typography>
                  </div>
                </div>
              ))}
            </div>
          </Grid>

          {/* Right Column - Visuals */}
          <Grid size={{ xs: 12, md: 6 }} className={styles.rightColumn}>
            {/* Background Blur */}
            <div className={styles.blurBackground} />

            {/* Main Card */}
            <div className={styles.mainCard}>
              <div className={styles.cardImageWrapper}>
                <Image
                  src="/images/greece.png"
                  alt="Trip to Greece"
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="(max-width: 600px) 100vw, 50vw"
                />
              </div>
              <div className={styles.cardInfo}>
                <Typography className={styles.cardTitle}>
                  Trip To Greece
                </Typography>
                <Typography className={styles.cardMeta}>
                  14-29 June | by Robbin joseph
                </Typography>
                <div className={styles.actionIcons}>
                  <div className={styles.actionIcon}><Leaf size={16} /></div>
                  <div className={styles.actionIcon}><MapPin size={16} /></div>
                  <div className={styles.actionIcon}><Send size={16} /></div>
                </div>
                <div className={styles.cardFooter}>
                  <Building size={20} className={styles.buildingIcon} />
                  <Typography className={styles.peopleText}>
                    24 people going
                  </Typography>
                </div>
              </div>

              {/* Floating Ongoing Card */}
              <div className={styles.floatingCard}>
                <div className={styles.floatingImageWrapper}>
                   {/* Placeholder for smaller avatar/image */}
                   <Image
                      src="/images/rome.png"
                      alt="Rome trip"
                      fill
                      style={{ objectFit: "cover" }}
                   />
                </div>
                <div className={styles.floatingContent}>
                  <Typography className={styles.floatingSubtext}>
                    Ongoing
                  </Typography>
                  <Typography className={styles.floatingTitle}>
                    Trip to rome
                  </Typography>
                  <Typography className={styles.floatingProgressText}>
                    <span>40%</span> completed
                  </Typography>
                  <div className={styles.progressBar}>
                    <div className={styles.progressFill} style={{ width: "40%" }} />
                  </div>
                </div>
              </div>
            </div>
          </Grid>
        </Grid>
      </Container>
    </section>
  );
}
