import Link from "next/link";
import Image from "next/image";
import { FaInstagram, FaLinkedin, FaEnvelope, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full bg-[var(--surface-secondary)] text-[var(--text-primary)] py-24 px-6 lg:px-12 mt-0 relative overflow-hidden border-t border-[var(--glass-border)] backdrop-blur-xl z-[60] pointer-events-auto">
      {/* Top accent line */}
      <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-[var(--accent-primary)]/40 to-transparent" />
      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 bg-radial-blue-center opacity-60 pointer-events-none" />
      {/* Subtle blue orb top-right */}
      <div className="absolute -top-32 -right-32 w-[400px] h-[400px] rounded-full bg-[var(--accent-primary)]/06 blur-[100px] pointer-events-none" />

      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-16 relative z-10">
        <div className="md:col-span-2 lg:col-span-2">

          <Link href="/" className="mb-8 inline-flex items-center gap-3 group">
            <Image
              src="/logo.png"
              alt="HINEET TECH logo"
              width={40}
              height={40}
              className="h-10 w-10 object-cover"
              priority
            />
            <div className="flex flex-col leading-none">
              <div className="text-2xl font-bold tracking-tighter text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors duration-200">
                HINEET TECH
              </div>
              <div className="text-xs font-semibold tracking-widest text-[var(--text-muted)] uppercase mt-1">
                Private Limited
              </div>
            </div>
          </Link>
          <p className="text-[var(--text-primary)] max-w-sm text-lg leading-relaxed">
            A connected ecosystem of technology, commerce, culture, and convenience, designed for the future.
          </p>
          <div className="flex items-center gap-5 mt-8">
            <a href="https://www.instagram.com/hineet.tech?igsh=NnpleXFnYjkycmt0&utm_source=qr" target="_blank" rel="noreferrer noopener" className="text-[var(--text-primary)] transition-colors hover:text-[#E4405F]" aria-label="Instagram">
              <FaInstagram className="w-8 h-8" />
            </a>
            <a href="https://www.linkedin.com/company/hineet-tech-pvt-ltd/" target="_blank" rel="noreferrer noopener" className="text-[var(--text-primary)] transition-colors hover:text-[#0A66C2]" aria-label="LinkedIn">
              <FaLinkedin className="w-8 h-8" />
            </a>
            <a href="https://wa.me/919664134872" target="_blank" rel="noreferrer noopener" className="text-[var(--text-primary)] transition-colors hover:text-[#25D366]" aria-label="WhatsApp">
              <FaWhatsapp className="w-8 h-8" />
            </a>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=hineettechprivatelimited@gmail.com" target="_blank" rel="noreferrer noopener" className="text-[var(--text-primary)] transition-colors hover:text-[#EA4335]" aria-label="Email">
              <FaEnvelope className="w-8 h-8" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-sm uppercase tracking-widest mb-6 text-[var(--text-primary)]">About</h4>
          <ul className="space-y-4">
            {[
              { label: "Culture", href: "/culture" },
              { label: "Careers", href: "/careers" },
              { label: "Product", href: "/products" },
              { label: "Contact", href: "/contact" },
            ].map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="relative group text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors font-medium pointer-events-auto z-[60]"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-[1.5px] bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] rounded-full w-0 group-hover:w-full transition-all duration-400" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-sm uppercase tracking-widest mb-6 text-[var(--text-primary)]">Our Product</h4>
          <ul className="space-y-4">
            {[
              { label: "Wapex", href: "/products/wapex" },
              { label: "Propwise", href: "/products/propwise" },
              { label: "School", href: "/products/school-os" },
              { label: "Project Management", href: "/products/project-management" },
            ].map((product) => (
              <li key={product.label}>
                <Link
                  href={product.href}
                  className="relative group text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors font-medium pointer-events-auto z-[60]"
                >
                  {product.label}
                  <span className="absolute -bottom-1 left-0 h-[1.5px] bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] rounded-full w-0 group-hover:w-full transition-all duration-400" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-sm uppercase tracking-widest mb-6 text-[var(--text-primary)]">Connect</h4>
          <ul className="space-y-4">
            {[
              { label: "LinkedIn", href: "https://www.linkedin.com/company/hineet-tech-pvt-ltd/" },
              { label: "Instagram", href: "https://www.instagram.com/hineet.tech?igsh=NnpleXFnYjkycmt0&utm_source=qr" },
              { label: "WhatsApp", href: "https://wa.me/919664134872" },
              { label: "Gmail", href: "https://mail.google.com/mail/?view=cm&fs=1&to=hineettechprivatelimited@gmail.com" },
            ].map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noreferrer noopener" : undefined}
                  className="relative group text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors font-medium pointer-events-auto z-[60]"
                >
                  {social.label}
                  <span className="absolute -bottom-1 left-0 h-[1.5px] bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] rounded-full w-0 group-hover:w-full transition-all duration-400" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>



      <div className="container mx-auto mt-20 pt-8 border-t border-[var(--glass-border)] flex flex-col md:flex-row items-center justify-between relative z-10">
        <p className="text-[var(--text-primary)] text-sm">
          &copy; {new Date().getFullYear()} HINEET TECH Private Limited. All rights reserved.
        </p>
        <div className="flex gap-6 mt-6 md:mt-0 text-sm text-[var(--text-primary)]">
          <Link href="#" className="relative group hover:text-[var(--accent-primary)] transition-colors">Privacy Policy<span className="absolute -bottom-1 left-0 h-[1.5px] bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] rounded-full w-0 group-hover:w-full transition-all duration-400" /></Link>
          <Link href="#" className="relative group hover:text-[var(--accent-primary)] transition-colors">Terms of Service<span className="absolute -bottom-1 left-0 h-[1.5px] bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] rounded-full w-0 group-hover:w-full transition-all duration-400" /></Link>
        </div>
      </div>
    </footer>
  );
}
