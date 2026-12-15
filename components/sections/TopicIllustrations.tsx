export function RiceTerraces({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 600 268"
      preserveAspectRatio="xMidYMax slice"
    >
      <defs>
        <g id="topics-rice">
          <path d="M0 0C-1-21 0-37 8-62M0-12c-8-10-13-17-24-24M0-8c7-10 13-13 26-17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M5-43c-3-13 2-19 6-24 4 10 3 18-6 24Zm-1 8c-8-2-12-9-10-17 8 2 13 9 10 17Zm1-2c1-10 8-15 16-16-1 8-8 15-16 16Z" fill="currentColor" />
        </g>
      </defs>

      <circle cx="469" cy="77" r="59" fill="var(--color-fresh-lime)" opacity=".72" />
      <circle cx="469" cy="77" r="39" fill="var(--color-harvest-orange)" />
      <path d="M294 76h76m-54 12h32m169 25h54m-38 12h33" fill="none" stroke="var(--color-warm-cream)" strokeWidth="2" strokeLinecap="round" opacity=".85" />
      <path d="M0 194c74-17 99-61 143-61 53 0 109 33 177 40 75 8 141-72 183-68 43 4 65 23 97 43v120H0Z" fill="#a9c781" />
      <path d="M0 211c86-44 155-36 226-12 59 19 124-10 198-21 62-9 129 1 176 22v68H0Z" fill="var(--color-leaf-green)" />
      <path d="M0 238c90-31 150-26 251-3 93 21 183-24 260-19 34 2 61 8 89 18v34H0Z" fill="var(--color-forest-green)" />
      <g fill="none" stroke="var(--color-fresh-lime)" strokeLinecap="round" opacity=".78">
        <path strokeWidth="2.5" d="M9 225c66-35 135-34 215-7 70 24 126-13 206-27 57-10 115-2 162 16M3 243c84-28 150-21 223-3 80 21 138-12 207-24 49-10 109-8 164 14M81 251c74-7 110 0 169 12m119-11c65-14 127-30 197-13" />
      </g>
      <g color="var(--color-fresh-lime)">
        <g data-reveal-leaf>
          <use href="#topics-rice" transform="translate(74 267) scale(1.06)" />
          <use href="#topics-rice" transform="translate(108 266) scale(.82)" />
        </g>
        <g data-reveal-leaf>
          <use href="#topics-rice" transform="translate(540 268) scale(1.04)" />
          <use href="#topics-rice" transform="translate(571 268) scale(.79)" />
        </g>
      </g>
    </svg>
  );
}

export function GardenTools({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 370 190">
      <path d="M76 190c20-36 67-53 111-44 48 10 75-26 118-22 26 2 48 14 65 36v30Z" fill="var(--color-harvest-orange)" opacity=".42" />
      <path d="M102 174c41-25 83-14 120-12 43 2 71-27 126-14" fill="none" stroke="var(--color-soil-brown)" strokeWidth="1.5" strokeDasharray="3 6" strokeLinecap="round" opacity=".55" />
      <g transform="rotate(-9 186 109)">
        <path d="M124 84c-42-46-82-8-50 35 10 13 28 19 45 16" fill="none" stroke="var(--color-forest-green)" strokeWidth="10" strokeLinecap="round" />
        <path d="M211 113c41-7 55-34 71-54l17 15c-29 41-48 62-87 65" fill="var(--color-leaf-green)" stroke="var(--color-forest-green)" strokeWidth="4" strokeLinejoin="round" />
        <path d="m286 52 22 14-9 15-24-18Z" fill="var(--color-fresh-lime)" stroke="var(--color-forest-green)" strokeWidth="4" strokeLinejoin="round" />
        <path d="M124 81h81q12 1 11 13l-7 46q-2 17-20 18h-59q-18-1-20-16l-6-45q-2-16 20-16Z" fill="var(--color-leaf-green)" stroke="var(--color-forest-green)" strokeWidth="4" />
        <path d="M122 92h73m-67 51 64 1" fill="none" stroke="var(--color-fresh-lime)" strokeWidth="2.5" strokeLinecap="round" opacity=".85" />
        <path d="M155 130c-1-14 3-24 14-29 3 13-4 21-14 22-10 0-15-6-16-16 10 1 16 6 16 16" fill="none" stroke="var(--color-warm-cream)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g fill="none" stroke="var(--color-forest-green)" strokeLinecap="round" strokeWidth="2">
        <path d="m307 45 10-9m-5 22 12-4m-6 16 13 1" opacity=".65" />
      </g>
      <g data-reveal-leaf>
        <path d="M321 163c-3-22 2-37 11-51m-12 38c-5-11-13-15-20-19" fill="none" stroke="var(--color-forest-green)" strokeLinecap="round" strokeWidth="2" />
        <path d="M321 140c0-23 15-30 30-27-4 17-15 25-30 27Zm0 10c-13 1-23-7-26-21 14 1 24 8 26 21Z" fill="var(--color-leaf-green)" />
      </g>
      <circle cx="53" cy="143" r="3" fill="var(--color-soil-brown)" opacity=".65" />
      <circle cx="102" cy="170" r="2.5" fill="var(--color-soil-brown)" opacity=".65" />
    </svg>
  );
}
