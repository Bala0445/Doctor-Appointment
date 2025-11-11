import React from "react";
import styles from "../styles/Home.module.css";
import Marquee from "react-fast-marquee";

export default function Home() {
  return (
    <div className={styles.home}>
      <div>
        <Marquee className={styles.marquee}>BM Hospital</Marquee>
        <h1>Welcome to BM Hospital</h1>
        <p>Book your doctor appointments easily online</p>
      </div>
    </div>
  );
}
