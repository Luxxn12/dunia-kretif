import { Pause, Play, Sprout } from "lucide-react";
import styles from "./TopicTicker.module.css";

const topics = [
  "Cerita Petani",
  "Tips Berkebun",
  "Tanaman",
  "Sawah",
  "Hasil Panen",
  "Edukasi Pertanian",
];

export function TopicTicker() {
  return (
    <section aria-label="Topik Dunia Kretif" className={styles.ticker}>
      <input
        id="pause-topic-ticker"
        type="checkbox"
        className={`sr-only ${styles.toggle}`}
      />
      <div className={styles.viewport}>
        <div className={styles.track}>
          {[false, true].map((duplicate) => (
            <ul
              key={String(duplicate)}
              role="list"
              aria-hidden={duplicate || undefined}
              className={styles.group}
            >
              {topics.map((topic) => (
                <li key={topic} className={styles.topic}>
                  <Sprout aria-hidden="true" size={17} strokeWidth={1.8} />
                  {topic}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <label htmlFor="pause-topic-ticker" className={styles.control}>
        <span className="sr-only">Jeda gerakan topik</span>
        <Pause aria-hidden="true" size={16} className={styles.pauseIcon} />
        <Play aria-hidden="true" size={16} className={styles.playIcon} />
      </label>
    </section>
  );
}
