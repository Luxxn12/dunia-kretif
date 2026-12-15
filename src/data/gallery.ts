import "server-only";

import { readdirSync } from "node:fs";
import { extname, join } from "node:path";

const galleryPath = "/image/gallery/conten";
const allowedExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const names = new Intl.Collator("id", { numeric: true });

const thumbnailTitles = new Map([
  ["Mbuang_bunga_cabai_hasil_kaget_f69fb340", "Buang Bunga Cabai Pertama, Hasilnya Bikin Kaget!"],
  ["Membuat_aromaterapi_di_sawah_35c6c42e", "Dikira Bikin Aromaterapi di Sawah"],
  ["Membuat_thumbnail_YouTube_video_a50d0bf0", "Dikira Merusak Sawah Sendiri"],
  ["Papaya_leaf_water_on_chili_cebab8a5", "Rahasia Air Daun Pepaya di Kebun Cabai"],
  ["Person_holding_charcoal_for_plants_5c4e2906", "Pakai Arang di Kebun Cabai, Apa Hasilnya?"],
  ["Shocked_stickman_viewing_rice_paddy_9915865a", "Dikira Bikin Padi Lengket dan Berjamur"],
  ["Stickman_examining_rice_seedlings_e0032f26", "Potong Bibit Padi Sebelum Tanam, Apa Jadinya?"],
  ["Stickman_looking_at_dry_field_2037a1b4", "Sawah Kekeringan, Benarkah Gagal Panen?"],
  ["Thumbnail_kebun_hasil_bikin_kaget_8a8774f9", "Dikira Memancing Hama Datang ke Kebun"],
  ["Thumbnail_kopi_sisa_ampas_agung_75ddc9c2", "Dikira Cuma Ampas Kopi, Apa Jadinya di Kebun Cabai?"],
  ["Thumbnail_with_text_and_character_0bf6f5ad", "Dikira Rebutan Pupuk dengan Cabai"],
  ["Thumbnail_YouTube_dengan_teks_besar_3d120496", "Dikira Cuma Menunggu Hujan di Sawah"],
]);

function formatFilename(stem: string): string {
  const title = stem
    .replace(/[_-](?=[a-f\d]*[a-f])[a-f\d]{8}$/i, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return title ? title[0].toLocaleUpperCase("id") + title.slice(1) : stem;
}

export interface GalleryItem {
  filename: string;
  title: string;
  image: string;
}

export function getGallery(): GalleryItem[] {
  const directory = join(process.cwd(), "public", "image", "gallery", "conten");

  try {
    return readdirSync(directory, { withFileTypes: true })
      .filter((entry) => entry.isFile() && allowedExtensions.has(extname(entry.name).toLowerCase()))
      .sort((first, second) => names.compare(first.name, second.name))
      .map(({ name }) => {
        const stem = name.slice(0, -extname(name).length);

        return {
          filename: name,
          title: thumbnailTitles.get(stem) ?? formatFilename(stem),
          image: `${galleryPath}/${encodeURIComponent(name)}`,
        };
      });
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") {
      return [];
    }

    throw error;
  }
}
