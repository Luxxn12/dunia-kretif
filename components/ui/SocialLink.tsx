import type { SocialPlatform } from "@/src/config/socials";

const socialIconPaths = {
  YouTube:
    "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z",
  Facebook:
    "M14 22v-9h3l.5-3.5H14V7.3c0-1 .3-1.8 1.8-1.8h1.9V2.4A24 24 0 0 0 15 2c-2.8 0-4.8 1.7-4.8 4.9v2.6H7V13h3.2v9H14Z",
  TikTok:
    "M16.5 2c.3 2.6 1.8 4 4.5 4.2v3.5a8.7 8.7 0 0 1-4.5-1.3v6.9a6.8 6.8 0 1 1-6.8-6.8c.4 0 .7 0 1 .1v3.5a3.3 3.3 0 1 0 2.3 3.2V2h3.5Z",
};

interface SocialLinkProps {
  platform: SocialPlatform;
  href: string | null;
  className: string;
  unavailableClassName: string;
  label?: string;
  iconOnly?: boolean;
  onClick?: () => void;
}

export function SocialLink({
  platform,
  href,
  className,
  unavailableClassName,
  label = platform,
  iconOnly = false,
  onClick,
}: SocialLinkProps) {
  const content = (
    <>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 shrink-0 fill-current">
        <path d={socialIconPaths[platform]} fillRule="evenodd" />
      </svg>
      <span className={iconOnly ? "sr-only" : undefined}>{label}</span>
    </>
  );

  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={className}
    >
      {content}
    </a>
  ) : (
    <span className={unavailableClassName} title="Tautan resmi belum tersedia">
      {content}
      <span className="sr-only"> (tautan belum tersedia)</span>
    </span>
  );
}
