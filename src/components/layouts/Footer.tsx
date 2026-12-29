
import Link from "next/link";
import Image from "next/image";

const quickLinks = [
  { label: "All Notes", href: "/workspace" },
  { label: "Pinned", href: "/workspace?filter=pinned" },
  { label: "Archive", href: "/workspace?filter=archive" },
  { label: "Trash", href: "/workspace?filter=trash" },
  { label: "Settings", href: "/workspace/settings" },
];

const informationLinks = [
  { label: "Sitemap", href: "/sitemap.xml" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">

          {/* Brand */}
          <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
            <Link
              href="/"
              className="flex items-center gap-3"
              aria-label="Note Keeper home"
            >
              <Image
                src="/logo/logo.png"
                alt="Note Keeper logo"
                width={44}
                height={44}
                className="rounded-xl"
              />

              <span className="text-2xl font-bold tracking-tight text-foreground">
                Note <span className="text-primary">Keeper</span>
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-muted-foreground">
              Capture your thoughts, organize your ideas, and keep everything
              important in one beautiful workspace.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center sm:text-left">
            <h3 className="mb-5 text-base font-semibold text-foreground">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div className="text-center sm:text-left">
            <h3 className="mb-5 text-base font-semibold text-foreground">
              Information
            </h3>

            <ul className="space-y-3">
              {informationLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-border pt-6">
          <p className="text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} Note Keeper. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
