import Link from "next/link";

// lucide-react no longer ships brand icons, so these social glyphs are small inline SVGs.
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="size-5">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="size-5">
      <path d="M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H8v3h3v6h3v-6h3l1-3h-4V9c0-.6.4-1 1-1z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-5">
      <path d="M18.9 3H21l-6.6 7.6L22 21h-6.1l-4.8-6.3L5.6 21H3.4l7.1-8.1L2 3h6.2l4.3 5.7L18.9 3Zm-1.1 16h1.2L8.3 4.9H7l10.8 14.1Z" />
    </svg>
  );
}

// Placeholder destinations -- these informational pages are out of scope for the storefront phase.
const footerLinks = {
  Company: [
    { label: "About Us", href: "#" },
    { label: "Contact Us", href: "#" },
  ],
  Help: [
    { label: "FAQs", href: "#" },
    { label: "Track Order", href: "#" },
    { label: "Shipping Info", href: "#" },
  ],
  Policies: [
    { label: "Return Policy", href: "#" },
    { label: "Terms of Use", href: "#" },
    { label: "Privacy Policy", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <span className="font-serif text-2xl italic text-foreground">Clothes</span>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              An editorial take on everyday women&apos;s fashion — kurtis, sarees, dresses and
              accessories, curated with care.
            </p>
            <div className="mt-4 flex gap-3">
              <Link href="#" aria-label="Instagram" className="text-muted-foreground hover:text-foreground">
                <InstagramIcon />
              </Link>
              <Link href="#" aria-label="Facebook" className="text-muted-foreground hover:text-foreground">
                <FacebookIcon />
              </Link>
              <Link href="#" aria-label="Twitter" className="text-muted-foreground hover:text-foreground">
                <TwitterIcon />
              </Link>
            </div>
          </div>
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-sm font-medium text-foreground">{heading}</h3>
              <ul className="mt-4 space-y-2.5">
                {links.map((link) => (
                  <li key={`${heading}-${link.label}`}>
                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Clothes. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
