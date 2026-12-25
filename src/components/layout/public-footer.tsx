import Link from "next/link";
import { Logo } from "./logo";

const groups = [
  { title: "Produk", links: [["/fitur", "Fitur"], ["/harga", "Harga"], ["/daftar", "Daftar"]] },
  { title: "Bantuan", links: [["/faq", "FAQ"], ["/kontak", "Kontak"], ["/tentang", "Tentang kami"]] },
  { title: "Legal", links: [["/privasi", "Kebijakan Privasi"], ["/syarat", "Syarat Layanan"]] },
];

// Tautan media sosial ditambahkan setelah akunnya ada.
export function PublicFooter() {
  return (
    <footer className="border-t border-line bg-subtle">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-8 px-4 py-12 md:grid-cols-[2fr_1fr_1fr_1fr] md:px-6">
        <div className="max-md:col-span-2">
          <Logo />
          <p className="mt-3 text-fg-secondary">Belajar lebih pintar, bukan lebih keras.</p>
        </div>
        {groups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <p className="font-semibold">{group.title}</p>
            <ul className="mt-1">
              {group.links.map(([href, label]) => <li key={href}><Link href={href} className="inline-flex min-h-11 min-w-11 items-center text-fg-secondary transition duration-150 hover:text-fg">{label}</Link></li>)}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
}
