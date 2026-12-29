
import Link from "next/link";
import Image from "next/image";

const footerLinks = [
  { label: "All Notes", href: "/workspace" },
  { label: "Pinned", href: "/workspace?filter=pinned" },
  { label: "Archive", href: "/workspace?filter=archive" },
  { label: "Trash", href: "/workspace?filter=trash" },
  { label: "Settings", href: "/workspace/settings" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-5 sm:flex-row sm:px-8 lg:px-10">

        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label="Note Keeper home"
        >
          <Image
            src="/logo/logo.png"
            alt="Note Keeper"
            width={38}
            height={38}
            priority
            className="rounded-xl"
          />

          <span className="text-lg font-bold tracking-tight text-foreground">
            Note <span className="text-primary">Keeper</span>
          </span>
        </Link>
        {/* Footer Navigation */}
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3"
        >
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

      </div>
    </footer>
  );
}
