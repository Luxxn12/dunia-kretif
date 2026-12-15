export type SocialPlatform = "YouTube" | "Facebook" | "TikTok";

export const socials: ReadonlyArray<{ platform: SocialPlatform; href: string | null }> = [
  { platform: "YouTube", href: "https://www.youtube.com/@PahamTani" },
  { platform: "Facebook", href: "https://www.facebook.com/people/Dunia-Kretif/61596383623026/" },
  { platform: "TikTok", href: "https://www.tiktok.com/@duniakretif" },
];
