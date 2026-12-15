import styles from "./HeroSection.module.css";

export function HeroLandscape() {
  return (
    <svg
      className={styles.landscape}
      viewBox="0 0 600 610"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hero-sky" x2="0" y2="1">
          <stop stopColor="#e8f2cf" />
          <stop offset="1" stopColor="var(--color-warm-cream)" />
        </linearGradient>
        <linearGradient id="hero-meadow" x2="0" y2="1">
          <stop stopColor="#91b950" />
          <stop offset="1" stopColor="var(--color-leaf-green)" />
        </linearGradient>
        <g id="hero-tree">
          <path d="M0 0v-66" stroke="var(--color-soil-brown)" strokeWidth="6" strokeLinecap="round" />
          <path d="M0-29c-29 0-37-22-21-35-5-19 11-38 23-36 18 0 29 19 22 36C41-50 29-27 0-29Z" fill="var(--color-leaf-green)" />
          <path d="M0-28v-47m0 28 12-12m-12 6-9-10" fill="none" stroke="var(--color-forest-green)" strokeWidth="3" strokeLinecap="round" />
        </g>
        <g id="hero-seedling">
          <path d="M0 1c0-12 2-19 8-26M0-5c-2-8-5-12-10-15" fill="none" stroke="var(--color-forest-green)" strokeWidth="3" strokeLinecap="round" />
          <path d="M3-10c-2-13 4-19 16-20 1 10-6 19-16 20ZM-1-6c-12-1-17-8-17-16 12 0 19 7 17 16Z" fill="currentColor" />
        </g>
      </defs>

      <path fill="url(#hero-sky)" d="M0 0h600v610H0z" />
      <g data-hero-depth="sky">
        <circle cx="408" cy="129" r="77" fill="#f8d077" opacity=".42" />
        <circle cx="408" cy="129" r="57" fill="var(--color-harvest-orange)" />
        <g fill="#fdfbf1">
          <path data-hero-cloud d="M74 148a18 18 0 0 1 18-18c3-16 17-27 34-27 15 0 28 9 33 23a21 21 0 1 1 9 40H93a19 19 0 0 1-19-18Z" />
          <path data-hero-cloud d="M472 180a15 15 0 0 1 16-15 27 27 0 0 1 51-5 18 18 0 1 1 9 34h-60a15 15 0 0 1-16-14Z" />
        </g>
      </g>
      <g data-hero-depth="hills">
        <path d="M0 272c91-87 164-93 254-12 33 29 56 34 81 37 67-96 173-121 265-74v147H0Z" fill="#bad18b" />
        <path d="M0 289c89-34 165-10 234 22 108 50 173-73 366-33v115H0Z" fill="#89ae62" />
      </g>
      <path d="M0 324c103-57 204-33 282 7 95 52 195-25 318-22v301H0Z" fill="url(#hero-meadow)" />
      <g fill="none" stroke="#d5e6a0" strokeLinecap="round" opacity=".82">
        <path d="M-25 371c116-57 227-49 331-4m-336 34c118-49 224-46 326-12m-319 42c105-42 194-41 283-16m-256 46c77-24 151-24 215-15" strokeWidth="4" />
        <path d="M384 353c82-35 161-41 232-27m-202 40c61-22 132-27 202-15" strokeWidth="3" />
      </g>
      <use href="#hero-tree" transform="translate(76 350) scale(.83)" />
      <use href="#hero-tree" transform="translate(117 341) scale(.55)" />
      <use href="#hero-tree" transform="translate(538 347) scale(.82)" />
      <use href="#hero-tree" transform="translate(575 360) scale(.56)" />
      <path d="M222 610c-21-49-20-79 1-103 36-42 91-60 120-95 14-17 13-38-6-52 51 23 57 60 12 102-56 52-88 87-64 148Z" fill="#e4c884" />
      <path d="M0 528c80-64 151-61 217-36L174 610H0Z" fill="var(--color-forest-green)" />
      <g fill="none" stroke="#85ac57" strokeLinecap="round" strokeWidth="3">
        <path d="M0 557c64-51 130-59 204-44M0 583c62-47 124-53 191-46M15 610c55-38 110-48 167-47" />
      </g>
      <path d="M393 520c49-53 135-56 207-39v129H321Z" fill="#986943" />
      <path d="M365 552c73-47 143-53 245-37m-274 63c76-47 162-51 274-35m-276 56c75-38 157-40 275-27" fill="none" stroke="#c39059" strokeWidth="4" />
      <g color="#a8ce69" data-hero-depth="plants">
        <use href="#hero-seedling" transform="translate(435 514) scale(.77)" />
        <use href="#hero-seedling" transform="translate(491 498) scale(.8)" />
        <use href="#hero-seedling" transform="translate(551 503) scale(.89)" />
        <use href="#hero-seedling" transform="translate(392 556) scale(.94)" />
        <use href="#hero-seedling" transform="translate(472 544) scale(1.05)" />
        <use href="#hero-seedling" transform="translate(554 542) scale(1.08)" />
      </g>
      <ellipse cx="305" cy="555" rx="82" ry="13" fill="var(--color-forest-green)" opacity=".22" />
    </svg>
  );
}
