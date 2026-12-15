import Image from "next/image";

interface CharacterPortraitProps {
  outlineId: string;
  className?: string;
  alt: string;
  sizes: string;
  preload?: boolean;
}

export function CharacterPortrait({
  outlineId,
  className,
  alt,
  sizes,
  preload,
}: CharacterPortraitProps) {
  return (
    <>
      {/* Keep the supplied image intact and clip only the paper around the character. */}
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <clipPath id={outlineId} clipPathUnits="objectBoundingBox">
            <path
              transform="scale(.00413223 .00238095)"
              d="M112 39Q126 23 153 27Q173 28 182 45Q189 57 190 78Q206 96 211 113Q207 122 197 119L188 115Q197 121 198 131Q199 145 181 153Q179 167 165 173Q189 179 190 213Q194 236 184 257Q181 267 176 269Q181 281 180 294Q186 308 177 316Q170 319 165 311Q164 319 161 325Q162 350 154 387Q162 398 153 406Q141 411 132 406Q127 402 133 394L135 387Q129 367 125 339Q122 362 121 385Q127 397 115 400Q97 404 91 397Q88 390 103 384Q98 361 96 341Q92 316 93 286L88 265Q78 254 80 244L81 235Q71 249 65 245Q54 240 48 211Q37 201 37 191Q36 179 45 178Q53 176 58 184Q68 185 71 195Q74 201 69 208L73 212Q80 191 91 182Q78 178 65 151Q51 148 49 139Q45 128 52 120Q50 105 55 92L49 92Q43 85 50 74Q58 56 74 50Q74 37 89 36Z"
            />
          </clipPath>
        </defs>
      </svg>
      <Image
        src="/image/karakter.png"
        alt={alt}
        width={768}
        height={1330}
        sizes={sizes}
        preload={preload}
        style={{ clipPath: `url(#${outlineId})` }}
        className={className}
      />
    </>
  );
}
