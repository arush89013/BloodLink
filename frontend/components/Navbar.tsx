import Link from "next/link";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/request", label: "Find Blood" },
  { href: "/donor", label: "Donor Portal" },
  { href: "/admin", label: "Admin" },
];

export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight text-slate-900">
          BLOOD<span className="text-red-600">LINK</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-red-600 transition"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
