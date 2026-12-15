export function SocialLandscape({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 510 350">
      <defs>
        <g id="social-rice-stem">
          <path d="M0 0C-2-37 3-69 13-102M0-19c-13-18-25-24-41-28M0-10c12-16 24-22 41-28" fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" />
          <path d="M8-68c-7-15-5-28 6-39 7 15 4 29-6 39Zm-4 14c-13-4-19-14-15-27 13 4 19 14 15 27Zm5-3c2-16 12-24 25-27-1 14-11 24-25 27ZM-5-24c-20-1-34-9-39-24 19-1 35 8 39 24Zm10 10c7-18 21-25 39-25C39-22 21-14 5-14Z" fill="currentColor" />
        </g>
        <pattern id="social-landscape-grain" width="11" height="11" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="2" r=".65" fill="var(--color-warm-cream)" />
          <circle cx="7" cy="7" r=".45" fill="var(--color-warm-cream)" />
        </pattern>
        <clipPath id="social-landscape-arch">
          <path d="M18 326V252C18 124 121 20 252 20s234 104 234 232v74Z" />
        </clipPath>
      </defs>

      <g clipPath="url(#social-landscape-arch)">
        <path d="M18 20h468v306H18z" fill="#255d3d" />
        <circle cx="320" cy="114" r="78" fill="var(--color-fresh-lime)" fillOpacity=".25" />
        <circle cx="320" cy="114" r="58" fill="var(--color-harvest-orange)" />
        <path d="M62 199c62-26 107-56 161-50 73 9 118 63 168 32 31-19 63-32 95-34v185H18V222Z" fill="#a3bd68" />
        <path d="M18 228c89-37 148-43 217-14 133 56 175-39 251-28v147H18Z" fill="var(--color-leaf-green)" />
        <path d="M18 258c102-53 172-29 251 1 91 34 129-20 217-32v106H18Z" fill="#2c633b" />
        <path d="M18 287c105-51 160-20 246 10 99 33 133-22 222-33v69H18Z" fill="#103d2b" />
        <g fill="none" stroke="var(--color-fresh-lime)" strokeWidth="2" strokeOpacity=".75" strokeLinecap="round">
          <path d="M18 242c100-45 159-31 226 0 101 46 154-23 242-30m-468 59c94-46 165-26 236 3 102 42 132-25 232-33M18 304c113-53 169-12 251 17m22 5c72 9 124-36 195-44" />
        </g>
        <path d="M18 20h468v306H18z" fill="url(#social-landscape-grain)" opacity=".26" />
        <path d="M111 118h62m-50 12h25m242 12h43m-32 11h27" fill="none" stroke="var(--color-warm-cream)" strokeWidth="2" strokeLinecap="round" opacity=".7" />
      </g>

      <path d="M18 326V252C18 124 121 20 252 20s234 104 234 232v74H18Z" fill="none" stroke="var(--color-fresh-lime)" strokeWidth="1.5" opacity=".48" />
      <g color="var(--color-fresh-lime)">
        <use href="#social-rice-stem" transform="translate(68 324) rotate(-10) scale(1.1)" />
        <use href="#social-rice-stem" transform="translate(98 324) rotate(11) scale(.82)" />
        <use href="#social-rice-stem" transform="translate(455 326) rotate(9) scale(.92)" />
      </g>
    </svg>
  );
}
