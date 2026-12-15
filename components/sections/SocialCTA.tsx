import { ScrollReveal } from "@/components/animation/ScrollReveal";
import { SocialLink } from "@/components/ui/SocialLink";
import { socials } from "@/src/config/socials";
import { SocialLandscape } from "./SocialLandscape";
import styles from "./SocialCTA.module.css";

export function SocialCTA() {
  const hasSocialLinks = socials.some(({ href }) => Boolean(href));

  return (
    <section id="media-sosial" aria-labelledby="social-cta-title" className={styles.section}>
      <div className={styles.inner}>
        <ScrollReveal>
          <div className={styles.layout}>
            <div className={styles.copy}>
              <h2 id="social-cta-title" className={styles.title} data-reveal="heading">
                Yuk, Tumbuh Bareng <span>Dunia Kretif!</span>
              </h2>
              <p className={styles.description} data-reveal="copy">
                Jangan sampai ketinggalan cerita dan konten terbaru dari dunia pertanian.
              </p>
              <div>
                <ul className={styles.actions} aria-label="Ikuti Dunia Kretif">
                  {socials.map((social) => (
                    <li key={social.platform} data-reveal="action">
                      <SocialLink
                        {...social}
                        label={`Ikuti di ${social.platform}`}
                        className={styles.action}
                        unavailableClassName={styles.unavailable}
                      />
                    </li>
                  ))}
                </ul>
                {!hasSocialLinks && (
                  <p className={styles.notice}>Tautan akun resmi belum tersedia.</p>
                )}
              </div>
            </div>
            <div className={styles.art} data-reveal="image">
              <SocialLandscape className={styles.landscape} />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
