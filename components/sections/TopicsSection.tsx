import Image from "next/image";
import { ScrollReveal } from "@/components/animation/ScrollReveal";
import { GardenTools, RiceTerraces } from "./TopicIllustrations";
import styles from "./TopicsSection.module.css";

export function TopicsSection() {
  return (
    <section id="topik" aria-labelledby="topics-title" className={styles.section}>
      <div className={styles.inner}>
        <ScrollReveal>
          <h2 id="topics-title" className={styles.title} data-reveal="heading">
            Jelajahi Dunia Pertanian.
          </h2>

          <ul className={styles.grid} role="list">
            <li className={styles.wide} data-reveal="card">
              <article className={`${styles.tile} ${styles.rice}`}>
                <div className={styles.copy}>
                  <h3>DUNIA SAWAH</h3>
                  <p>Aktivitas dan cerita dari area persawahan.</p>
                </div>
                <RiceTerraces className={`${styles.riceArt} ${styles.art}`} />
              </article>
            </li>
            <li className={styles.narrow} data-reveal="card">
              <article className={`${styles.tile} ${styles.garden}`}>
                <Image
                  src="/image/gallery/jahe-cabai.webp"
                  alt="Cabai merah di pohon dengan rimpang jahe di bawahnya."
                  fill
                  sizes="auto, (min-width: 76rem) 27rem, (min-width: 48rem) 45vw, 90vw"
                  className={`${styles.gardenImage} ${styles.art}`}
                />
                <div className={styles.copy}>
                  <h3>KEBUN &amp; TANAMAN</h3>
                  <p>Cabai, jahe, sayuran, buah, dan tanaman lainnya.</p>
                </div>
              </article>
            </li>
            <li className={styles.narrow} data-reveal="card">
              <article className={`${styles.tile} ${styles.tips}`}>
                <div className={styles.copy}>
                  <h3>TIPS &amp; TRIK</h3>
                  <p>Ide sederhana untuk merawat tanaman dan kebun.</p>
                </div>
                <GardenTools className={`${styles.tipsArt} ${styles.art}`} />
              </article>
            </li>
            <li className={styles.wide} data-reveal="card">
              <article className={`${styles.tile} ${styles.harvest}`}>
                <div className={styles.copy}>
                  <h3>CERITA PANEN</h3>
                  <p>Proses, hasil, dan kejutan di balik panen.</p>
                </div>
                <div className={styles.harvestPhoto}>
                  <Image
                    src="/image/gallery/panen.webp"
                    alt="Keranjang anyaman berisi tomat, wortel, dan buncis yang baru dipanen."
                    fill
                    sizes="auto, (min-width: 76rem) 22rem, (min-width: 48rem) 28vw, 52vw"
                    className={styles.art}
                  />
                </div>
              </article>
            </li>
          </ul>
        </ScrollReveal>
      </div>
    </section>
  );
}
