import { ArrowDownRight, ArrowRight, Leaf, Sprout, Wheat } from "lucide-react";
import { HeroMotion } from "@/components/animation/HeroMotion";
import { CharacterPortrait } from "@/components/ui/CharacterPortrait";
import { HeroLandscape } from "./HeroLandscape";
import styles from "./HeroSection.module.css";

export function HeroSection() {
  return (
    <HeroMotion>
      <section
        id="beranda"
        aria-labelledby="hero-title"
        tabIndex={-1}
        className={styles.hero}
      >
        <div className={styles.copy}>
          <p className={styles.eyebrow} data-hero-eyebrow>
            <Sprout aria-hidden="true" size={17} />
            Dari sawah, kebun, hingga meja makan
          </p>
          <h1 id="hero-title" className={styles.title}>
            <span data-hero-line>Dunia Pertanian,</span>{" "}
            <span data-hero-line>Dibuat Lebih Seru dan Kreatif.</span>
          </h1>
          <p className={styles.description} data-hero-copy>
            Ikuti cerita, tips, dan kejutan dari dunia petani. Belajar tentang
            tanaman, kebun, dan kehidupan di sawah lewat konten yang ringan dan
            menghibur.
          </p>
          <div className={styles.actions} data-hero-copy>
            <a href="#cerita" className={styles.primary}>
              Jelajahi Cerita
              <ArrowDownRight aria-hidden="true" size={18} />
            </a>
            <a href="#tentang" className={styles.secondary}>
              Tentang Kami
              <ArrowRight aria-hidden="true" size={17} />
            </a>
          </div>
        </div>

        <div className={styles.scene} data-hero-scene>
          <HeroLandscape />

          <div className={styles.characterEntrance} data-hero-mascot>
            <div className={styles.characterFloat} data-hero-float>
              <CharacterPortrait
                outlineId="hero-character-outline"
                alt="Karakter resmi Dunia Kretif melambaikan tangan di tengah sawah"
                sizes="(max-width: 480px) 45vw, (max-width: 767px) 220px, (max-width: 1100px) 25vw, 275px"
                preload
                className={styles.character}
              />
            </div>
          </div>

          <ul className={styles.labels} aria-label="Tema Dunia Kretif">
            <li className={styles.storyLabel} data-hero-label><Wheat aria-hidden="true" size={16} /> Cerita Petani</li>
            <li className={styles.gardenLabel} data-hero-label><Sprout aria-hidden="true" size={16} /> Tips Kebun</li>
            <li className={styles.farmLabel} data-hero-label><Leaf aria-hidden="true" size={16} /> Dunia Pertanian</li>
          </ul>
        </div>
      </section>
    </HeroMotion>
  );
}
