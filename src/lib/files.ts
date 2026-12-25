import { formatFileSize } from "./format";

const kinds = {
  pdf: { mime: "application/pdf", label: "PDF", magic: [0x25, 0x50, 0x44, 0x46] },
  png: { mime: "image/png", label: "PNG", magic: [0x89, 0x50, 0x4e, 0x47] },
  jpg: { mime: "image/jpeg", label: "JPG", magic: [0xff, 0xd8, 0xff] },
} as const;

export type FileKind = keyof typeof kinds;
export const acceptAttribute = (accept: FileKind[]) => accept.map((kind) => kinds[kind].mime).join(",");
export const acceptLabel = (accept: FileKind[]) => accept.map((kind) => kinds[kind].label).join(", ");

/**
 * Umpan balik cepat di browser. Isi berkas ikut diperiksa karena nama dan tipenya mudah dipalsukan.
 * Server tetap wajib memvalidasi ulang.
 */
export async function validateFile(file: File, accept: FileKind[], maxBytes: number): Promise<string | null> {
  if (file.size === 0) return "Berkas ini kosong. Pilih berkas lain.";
  if (file.size > maxBytes) return `Ukuran berkas ${formatFileSize(file.size)}, sedangkan batasnya ${formatFileSize(maxBytes)}.`;
  const head = new Uint8Array(await file.slice(0, 4).arrayBuffer());
  const matches = accept.some((kind) => kinds[kind].magic.every((byte, index) => head[index] === byte));
  return matches ? null : `Berkas ini bukan ${acceptLabel(accept)} yang valid.`;
}
