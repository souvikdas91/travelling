import React from "react";
import styles from "./Plane.module.css";

export default function Plane({ className }) {
  return (
    <div className={`${styles.planeContainer} ${className || ""}`} aria-hidden="true">
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 137 95"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={styles.planeSvg}
      >
        {/* Fuselage (Main Body) - w: 119.4px, bg: #E1E6E9 */}
        <path
          d="M12 42C35 38 105 32 125 32C132 32 135 36 128 39C105 48 35 62 12 62C5 62 2 52 12 42Z"
          fill="#E1E6E9"
        />

        {/* Tail Fins - w: 12.9px, 9.3px, bg: #D5D6DB */}
        <path
          d="M15 42L2 12L20 18L26 38Z"
          fill="#D5D6DB"
        />
        <path
          d="M12 62L4 78L18 78L24 62Z"
          fill="#D5D6DB"
        />

        {/* Main Wings - w: 75.9px, 30.3px, 22.8px, bg: #029BC5 */}
        <path
          d="M55 38L85 8C88 5 92 7 88 15L62 40Z"
          fill="#029BC5"
        />
        <path
          d="M60 48L95 80C98 83 102 81 98 73L70 45Z"
          fill="#029BC5"
        />

        {/* Engine - w: 21.3px, bg: #029BC5 */}
        <path
          d="M48 53H70V58H48V53Z"
          fill="#029BC5"
        />

        {/* Nose Cone - w: 6.3px, bg: #D5D6DB */}
        <path
          d="M125 32C128 32 132 34 130 36C128 38 125 38 124 36Z"
          fill="#D5D6DB"
        />

        {/* Windows - 11 tiny window elements, bg: #3A556A */}
        <g fill="#3A556A">
          <circle cx="112" cy="36" r="1.5" />
          <circle cx="106" cy="37" r="1.5" />
          <circle cx="100" cy="38" r="1.5" />
          <circle cx="94" cy="39" r="1.5" />
          <circle cx="88" cy="40" r="1.5" />
          <circle cx="82" cy="41" r="1.5" />
          <circle cx="76" cy="42" r="1.5" />
          <circle cx="70" cy="43" r="1.5" />
          <circle cx="64" cy="44" r="1.5" />
          <circle cx="58" cy="45" r="1.5" />
          <circle cx="52" cy="46" r="1.5" />
        </g>
      </svg>
    </div>
  );
}
