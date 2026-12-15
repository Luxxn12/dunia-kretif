export function AboutIllustration() {
  return (
    <svg viewBox="0 0 420 460" aria-hidden="true">
      <defs>
        <pattern id="about-paper" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="3" r="0.6" fill="var(--color-warm-cream)" />
          <circle cx="8" cy="8" r="0.45" fill="var(--color-warm-cream)" />
        </pattern>
        <g id="about-leaf">
          <path d="M0 0C-12-23-39-28-59-16-54 2-27 15 0 0Z" fill="currentColor" />
          <path d="M-5-2C-23-6-35-11-52-15" fill="none" stroke="var(--color-forest-green)" strokeWidth="1.5" strokeLinecap="round" opacity=".65" />
        </g>
        <g id="about-blossom">
          <path d="M0-15c6-6 12 0 10 7 8-1 11 7 5 12 4 7-3 13-10 10-4 7-12 5-15-2-8 0-10-8-5-13-3-7 5-13 11-9Z" fill="var(--color-warm-cream)" />
          <circle r="4" fill="var(--color-harvest-orange)" />
        </g>
      </defs>

      <path d="M0 0h420v460H0z" fill="var(--color-forest-green)" />
      <circle cx="215" cy="182" r="128" fill="var(--color-fresh-lime)" />
      <circle cx="215" cy="182" r="143" fill="none" stroke="var(--color-fresh-lime)" strokeOpacity=".38" strokeWidth="1.5" strokeDasharray="1 7" strokeLinecap="round" />
      <path d="M0 274c88-29 135-30 204-6 82 29 152 25 216-25v152H0Z" fill="#5e944b" />
      <path d="M0 302c82-42 155-34 232 2 67 31 139 11 188-19v129H0Z" fill="var(--color-leaf-green)" />
      <g fill="none" stroke="var(--color-fresh-lime)" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round">
        <path d="M-12 322c84-42 158-36 236 1 68 33 146 15 205-17M-9 343c71-42 153-37 227-1 72 35 143 20 212-15M-9 365c82-45 157-34 218-4 73 36 145 27 222-12" />
      </g>
      <path d="M0 379c94-26 164-28 235-8 47 14 111 16 185-2v91H0Z" fill="var(--color-soil-brown)" />
      <path d="M0 388c93-22 157-23 233-3 62 17 125 12 187-3" fill="none" stroke="var(--color-harvest-orange)" strokeOpacity=".7" strokeWidth="2" />
      <path d="M0 0h420v460H0z" fill="url(#about-paper)" opacity=".25" />

      <g fill="none" stroke="#e8bd7d" strokeWidth="2" strokeLinecap="round" opacity=".9">
        <path d="M214 371c-5 26-17 42-25 72m24-54c13 17 16 36 23 56m-33-41c-17 1-27 13-34 24m50-23c14 0 27 8 38 23m-67 2-8 11m47-14 15 11" />
      </g>

      <g fill="none" stroke="var(--color-forest-green)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M213 372c12-40 16-81 7-124-11-55-19-90 10-138" />
        <path d="M223 301c32-31 41-55 49-85m-57 11c-28-26-54-41-88-49m90 62c-21-12-40-13-56 6m52-59c25-27 47-31 71-34m-63 127c28-2 50 4 62 22" strokeWidth="4" />
      </g>

      <g color="var(--color-leaf-green)">
        <use href="#about-leaf" transform="translate(204 183) rotate(29) scale(1.25)" />
        <use href="#about-leaf" transform="translate(224 201) rotate(153) scale(.92)" />
        <use href="#about-leaf" transform="translate(206 259) rotate(25) scale(1.1)" />
        <use href="#about-leaf" transform="translate(244 267) rotate(140) scale(.85)" />
        <use href="#about-leaf" transform="translate(217 331) rotate(13) scale(1.12)" />
      </g>
      <g color="var(--color-forest-green)">
        <use href="#about-leaf" transform="translate(220 148) rotate(137) scale(1.03)" />
        <use href="#about-leaf" transform="translate(247 289) rotate(176) scale(.94)" />
      </g>
      <use href="#about-blossom" transform="translate(124 178) rotate(-12) scale(.86)" />
      <use href="#about-blossom" transform="translate(230 111) scale(.76)" />
      <use href="#about-blossom" transform="translate(284 151) rotate(14) scale(.72)" />

      <path d="M278 187c-8-8-34-8-43 9-9 19 5 45 30 47 26 2 44-16 40-36-3-16-16-22-27-20Z" fill="var(--color-tomato-red)" />
      <path d="M268 190c-4-7-2-13 3-20m-5 18-14 7 16-1 8 6 1-8 13-6-15-1" fill="var(--color-forest-green)" stroke="var(--color-forest-green)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M244 214c1 8 8 14 15 16" fill="none" stroke="var(--color-warm-cream)" strokeWidth="3" strokeLinecap="round" opacity=".65" />

      <path d="M162 248c-15-2-26 5-28 19-3 18 13 35 31 32 20-3 29-20 24-34-4-12-14-16-27-17Z" fill="var(--color-harvest-orange)" />
      <path d="M164 251c-5-7-4-12 1-17m-2 16-13 5 14 1 6 6 3-10 9-3-11-2" fill="var(--color-forest-green)" stroke="var(--color-forest-green)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />

      <g fill="none" stroke="var(--color-warm-cream)" strokeWidth="2" strokeLinecap="round" opacity=".8">
        <path d="M73 90v22m-11-11h22m246 8v16m-8-8h16M59 199l-8 5m14 9-5 8m292-35 9-3m-5 14 9 2" />
        <path d="M48 410l12-3m36 22 14 2m239-17 12-4m-86 31 15 1" opacity=".55" />
      </g>
    </svg>
  );
}
