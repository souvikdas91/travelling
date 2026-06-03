import React from "react";
import styles from "./Decore.module.css";

export default function Decore() {
  return (
    <div className={styles.decoreContainer} aria-hidden="true">
      {/* Organic yellow Jadoo background curve on top right */}
      <div className={styles.yellowBlobWrapper}>
        <svg
          viewBox="0 0 766 872"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={styles.yellowBlobSvg}
        >
          <path
            d="M766 0H150C300 200, 50 500, 0 872H766V0Z"
            fill="#FFF1DA"
          />
        </svg>
      </div>
      
      {/* Glowing purple blur on top left */}
      <div className={styles.purpleBlur} />
    </div>
  );
}
