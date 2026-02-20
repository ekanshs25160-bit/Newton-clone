import React from "react";
import styles from "./navbar.module.css";
import { BellIcon, ChevronDownIcon } from "@heroicons/react/24/outline";

function Navbar() {
  return (
    <div className={styles.navbar}>
      <div className={styles.leftSection}>
        <div className={styles.courseSelector}>
          <span>NST'25 CS+AI RU</span>
          <ChevronDownIcon width={16} />
        </div>

        <div className={styles.downloadBanner}>
          <span>Download the latest version of Athena.</span>
          <button className={styles.downloadButton}>Download</button>
        </div>
      </div>

      <div className={styles.rightSection}>
        <div className={styles.xpBadge}>
          <span>Total XP</span>
          <strong>8,660</strong>
        </div>

        <BellIcon width={24} />
        <div className={styles.profileCircle}>ES</div>
      </div>
    </div>
  );
}

export default Navbar;

// import React from "react";
// import "./navbar.css";

// const Navbar = () => {
//   return (
//     <div className="navbar">

//       {/* LEFT */}
//       <div className="navbar-left">
//         <div className="project-icon"></div>
//         <span className="project-name">NST'25 CS+AI RU</span>
//         <span className="dropdown-arrow">▼</span>
//       </div>

//       {/* CENTER */}
//       <div className="navbar-center">
//         <span className="banner-text">
//           Download the latest version of Athena.
//         </span>
//         <button className="download-btn">Download</button>
//       </div>

//       {/* RIGHT */}
//       <div className="navbar-right">

//         <div className="xp-badge">
//           <span>Total XP</span>
//           <strong>6,815</strong>
//         </div>

//         <div className="icon">👥</div>
//         <div className="icon">🔔</div>

//         <div className="avatar">FM</div>

//       </div>

//     </div>
//   );
// };

// export default Navbar;