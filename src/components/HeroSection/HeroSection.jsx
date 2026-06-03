import React from "react";
import Decore from "../Decore/Decore";
import TopNav from "../TopNav/TopNav";
import HeroContent from "../HeroContent/HeroContent";
import styles from "./HeroSection.module.css";
import { Volkhov, Poppins } from "next/font/google";

const volkhov = Volkhov({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-volkhov",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export default function HeroSection() {
  return (
    <div className={`${styles.heroWrapper} ${volkhov.variable} ${poppins.variable}`}>
      <Decore />
      <TopNav />
      <HeroContent />
    </div>
  );
}
