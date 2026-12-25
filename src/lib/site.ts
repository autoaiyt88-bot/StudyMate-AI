import type { Metadata } from "next";

/** Kosong selama domain belum ditentukan; mesin pencari ditolak sampai diisi. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || null;

export const publicPaths = ["/", "/fitur", "/harga", "/tentang", "/faq", "/kontak", "/privasi", "/syarat"];

export const pageMetadata = (title: string, description: string, path: string): Metadata => ({
  title, description, alternates: { canonical: path }, openGraph: { title, description, url: path, locale: "id_ID", type: "website" },
});
