import Image from "next/image";
import { cacheLife } from "next/cache";
import { ArrowUp } from "lucide-react";
import { SocialLink } from "@/components/ui/SocialLink";
import { navigation, site } from "@/config/site";
import { socials } from "@/src/config/socials";

const socialIcon =
  "grid size-11 place-items-center rounded-full border border-forest-green/20";

async function getCopyrightYear() {
  "use cache";
  cacheLife("hours");

  return new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
  }).format(new Date());
}

export async function Footer() {
  const year = await getCopyrightYear();

  return (
    <footer className="bg-warm-cream text-forest-green">
      <div className="mx-auto w-full max-w-site px-page-gutter">
        <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-5 py-8 md:py-10">
          <div className="flex items-center gap-4">
            <Image
              src="/image/logo.png"
              alt={site.name}
              width={64}
              height={64}
              className="size-16 shrink-0 object-contain"
            />
            <p className="max-w-64 text-sm leading-relaxed text-ink">
              Cerita, inspirasi, dan edukasi ringan dari dunia pertanian.
            </p>
          </div>

          <nav aria-label="Navigasi footer">
            <ul className="flex gap-x-5">
              {navigation.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="inline-flex min-h-11 items-center rounded-sm text-sm font-bold decoration-forest-green/45 underline-offset-4 hover:underline"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex gap-2" aria-label="Media sosial Dunia Kretif">
            {socials.map((social) => (
              <li key={social.platform}>
                <SocialLink
                  {...social}
                  iconOnly
                  className={`${socialIcon} hover:bg-fresh-lime motion-safe:transition-colors`}
                  unavailableClassName={`${socialIcon} text-forest-green/75`}
                />
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t border-forest-green/18 py-3">
          <p className="text-sm">© {year} {site.name}</p>
          <a
            href="#beranda"
            className="group inline-flex min-h-11 items-center gap-2 rounded-full py-1 text-sm font-extrabold decoration-forest-green/45 underline-offset-4 hover:underline"
          >
            Kembali ke atas
            <span className="grid size-8 place-items-center rounded-full bg-fresh-lime text-forest-green motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5">
              <ArrowUp aria-hidden="true" size={16} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
