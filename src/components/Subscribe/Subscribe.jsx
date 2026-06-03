"use client";

import React, { useState } from "react";
import { Container, Typography, InputBase, Button } from "@mui/material";
import { Mail, Send } from "lucide-react";
import styles from "./Subscribe.module.css";

export default function Subscribe() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      alert(`Subscribed with: ${email}`);
      setEmail("");
    }
  };

  return (
    <section className={styles.subscribeSection} id="subscribe">
      <Container maxWidth="lg" className={styles.container}>
        <div className={styles.subscribeBox}>
          {/* Decorative Elements */}
          <div className={styles.plusGrid}>
             {Array.from({ length: 15 }).map((_, i) => (
                <span key={i} className={i === 4 ? styles.plusAccent : styles.plusNormal}>+</span>
             ))}
          </div>
          <div className={styles.circleDecore1} />
          <div className={styles.circleDecore2} />
          
          <div className={styles.sendIconWrapper}>
            <div className={styles.sendIconCircle} />
            <Send size={24} className={styles.sendIcon} />
          </div>

          {/* Content */}
          <Typography variant="h3" className={styles.title}>
            Subscribe to get information, latest news and other interesting offers about Jadoo
          </Typography>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.inputWrapper}>
              <Mail size={20} className={styles.inputIcon} />
              <InputBase
                placeholder="Your email"
                className={styles.input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                required
              />
            </div>
            <Button type="submit" className={styles.subscribeBtn}>
              Subscribe
            </Button>
          </form>
        </div>
      </Container>
    </section>
  );
}
