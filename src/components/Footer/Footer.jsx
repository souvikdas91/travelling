import React from "react";
import { Container, Grid, Typography, IconButton } from "@mui/material";
import { Play } from "lucide-react";
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import AppleIcon from '@mui/icons-material/Apple';
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footerSection}>
      {/* Decorative Blob */}
      <div className={styles.decoreBlob} />

      <Container maxWidth="lg" className={styles.container}>
        <Grid container spacing={6} className={styles.topSection}>
          
          {/* Brand Column */}
          <Grid size={{ xs: 12, md: 3 }} className={styles.brandColumn}>
            <Typography variant="h4" className={styles.brandName}>
              Jadoo.
            </Typography>
            <Typography className={styles.brandDesc}>
              Book your trip in minute, get full
              Control for much longer.
            </Typography>
          </Grid>

          {/* Nav Links Column 1 */}
          <Grid size={{ xs: 12, sm: 4, md: 2 }}>
            <Typography className={styles.navTitle}>Company</Typography>
            <ul className={styles.navList}>
              <li><a href="#">About</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Mobile</a></li>
            </ul>
          </Grid>

          {/* Nav Links Column 2 */}
          <Grid size={{ xs: 12, sm: 4, md: 2 }}>
            <Typography className={styles.navTitle}>Contact</Typography>
            <ul className={styles.navList}>
              <li><a href="#">Help/FAQ</a></li>
              <li><a href="#">Press</a></li>
              <li><a href="#">Affilates</a></li>
            </ul>
          </Grid>

          {/* Nav Links Column 3 */}
          <Grid size={{ xs: 12, sm: 4, md: 2 }}>
            <Typography className={styles.navTitle}>More</Typography>
            <ul className={styles.navList}>
              <li><a href="#">Airlinefees</a></li>
              <li><a href="#">Airline</a></li>
              <li><a href="#">Low fare tips</a></li>
            </ul>
          </Grid>

          {/* Social and App Downloads */}
          <Grid size={{ xs: 12, md: 3 }} className={styles.outboundColumn}>
            <div className={styles.socialIcons}>
              <div className={styles.socialIconBox}>
                <FacebookIcon sx={{ fontSize: 18 }} />
              </div>
              <div className={styles.socialIconBoxActive}>
                <InstagramIcon sx={{ fontSize: 18 }} />
              </div>
              <div className={styles.socialIconBox}>
                <TwitterIcon sx={{ fontSize: 18 }} />
              </div>
            </div>

            <Typography className={styles.discoverText}>
              Discover our app
            </Typography>
            
            <div className={styles.appButtons}>
              <div className={styles.appButton}>
                <Play size={20} fill="#fff" />
                <div className={styles.appBtnText}>
                  <span>GET IT ON</span>
                  <strong>Google Play</strong>
                </div>
              </div>
              <div className={styles.appButton}>
                <AppleIcon sx={{ fontSize: 20, color: 'white' }} />
                <div className={styles.appBtnText}>
                  <span>Available on the</span>
                  <strong>Apple Store</strong>
                </div>
              </div>
            </div>
          </Grid>
        </Grid>

        {/* Copyright */}
        <Typography className={styles.copyright}>
          All rights reserved@jadoo.co
        </Typography>
      </Container>
    </footer>
  );
}
