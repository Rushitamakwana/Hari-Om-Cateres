import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Menu, X, PhoneCall, Mail, Download } from "lucide-react";
import { CONTACT } from "@/lib/menu-data";
import { HariomLogo } from "@/components/hariom-logo";
import { downloadMasterMenuPdf, downloadPackagesPdf } from "@/lib/master-pdf-downloader";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/packages", label: "Packages" },
  { to: "/menu-planner", label: "Menu Planner" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [downloadingCatalog, setDownloadingCatalog] = useState(false);
  const [downloadingPackages, setDownloadingPackages] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleCatalogDownload = async () => {
    setDownloadingCatalog(true);
    await downloadMasterMenuPdf();
    setDownloadingCatalog(false);
  };

  const handlePackagesDownload = async () => {
    setDownloadingPackages(true);
    await downloadPackagesPdf();
    setDownloadingPackages(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-card border-b border-border/50"
          : "bg-background/90 backdrop-blur-sm"
      }`}
    >
      {/* Top utility bar */}
      <div className="bg-primary text-primary-foreground text-xs border-b border-primary-foreground/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          {/* Authentic Indian Pure Veg Badge Symbol */}
          <div className="inline-flex items-center gap-2 font-bold tracking-wide">
            <span className="inline-flex items-center justify-center w-4 h-4 border-2 border-emerald-400 bg-white p-0.5 rounded-xs shrink-0 shadow-xs">
              <span className="w-2 h-2 bg-emerald-600 rounded-full" />
            </span>
            <span className="text-emerald-300 font-extrabold uppercase tracking-wider text-[11px]">
              100% Pure Vegetarian
            </span>
            <span className="hidden md:inline-block text-amber-300/80 text-[10px]">
              • Taste of Royal Catering
            </span>
          </div>

          <div className="flex items-center gap-4 sm:gap-6 text-[11px]">
            <a
              href={`tel:${CONTACT.phone}`}
              className="inline-flex items-center gap-1.5 hover:text-amber-300 transition font-medium"
            >
              <PhoneCall className="w-3.5 h-3.5 text-amber-300" />
              <span>+91 {CONTACT.phone}</span>
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-amber-300 transition font-medium"
            >
              <Mail className="w-3.5 h-3.5 text-amber-300" />
              <span>{CONTACT.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-3 group">
          <HariomLogo className="h-10 md:h-12 w-auto" />
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-2.5 lg:gap-4 xl:gap-6">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-xs lg:text-sm font-semibold text-foreground/85 hover:text-primary transition-colors relative py-1 whitespace-nowrap"
              activeProps={{ className: "text-primary font-bold" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Action Buttons: 1. Catalog PDF, 2. Package PDF (Green Button), 3. Call */}
        <div className="hidden lg:flex items-center gap-2">
          <button
            onClick={handleCatalogDownload}
            disabled={downloadingCatalog}
            className="inline-flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 px-3 py-1.5 rounded-full text-[11px] lg:text-xs font-bold shadow-xs hover:scale-105 transition-all cursor-pointer whitespace-nowrap"
            title="Download full Hariom Master Menu Catalog PDF"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Catalog PDF</span>
          </button>

          <button
            onClick={handlePackagesDownload}
            disabled={downloadingPackages}
            className="inline-flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white px-3 py-1.5 rounded-full text-[11px] lg:text-xs font-bold shadow-md hover:scale-105 transition-all cursor-pointer whitespace-nowrap"
            title="Download Fixed Menu Packages PDF"
          >
            <Download className="w-3.5 h-3.5 text-emerald-200 animate-bounce" />
            <span>Package PDF</span>
          </button>

          <a
            href={`tel:${CONTACT.phone}`}
            className="inline-flex items-center gap-1.5 bg-gradient-gold text-gold-foreground px-3.5 py-1.5 rounded-full text-[11px] lg:text-xs font-bold shadow-card hover:scale-105 transition-transform whitespace-nowrap"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Call</span>
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          className="md:hidden p-2 rounded-xl text-foreground hover:bg-muted/50 transition cursor-pointer"
          onClick={() => setOpen(!open)}
          aria-label="menu"
        >
          {open ? (
            <X className="w-6 h-6 text-primary" />
          ) : (
            <Menu className="w-6 h-6 text-primary" />
          )}
        </button>
      </div>

      {/* Mobile / Tablet Drawer Menu */}
      {open && (
        <div className="md:hidden bg-background border-t border-border shadow-xl animate-fade-in">
          <div className="flex flex-col p-5 gap-3">
            <div className="flex items-center gap-2 pb-2 border-b border-border">
              <span className="inline-flex items-center justify-center w-4 h-4 border-2 border-emerald-600 bg-white p-0.5 rounded-xs">
                <span className="w-2 h-2 bg-emerald-600 rounded-full" />
              </span>
              <span className="text-emerald-700 font-bold text-xs">
                100% Pure Vegetarian Catering
              </span>
            </div>

            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-2.5 text-base font-semibold text-foreground/90 hover:text-primary transition border-b border-border/30"
                activeProps={{ className: "text-primary font-bold" }}
              >
                {l.label}
              </Link>
            ))}

            <div className="pt-3 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setOpen(false);
                  handleCatalogDownload();
                }}
                disabled={downloadingCatalog}
                className="w-full inline-flex items-center justify-center gap-2 bg-amber-500 text-slate-950 py-2.5 rounded-xl text-xs font-bold shadow-xs cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download Catalog PDF
              </button>

              <button
                onClick={() => {
                  setOpen(false);
                  handlePackagesDownload();
                }}
                disabled={downloadingPackages}
                className="w-full inline-flex items-center justify-center gap-2 bg-emerald-700 text-white py-2.5 rounded-xl text-xs font-bold shadow-sm cursor-pointer"
              >
                <Download className="w-4 h-4 text-emerald-200" />
                Download Package PDF
              </button>

              <a
                href={`tel:${CONTACT.phone}`}
                className="w-full inline-flex items-center justify-center gap-2 bg-gradient-gold text-gold-foreground py-2.5 rounded-xl text-xs font-bold shadow-md"
              >
                <PhoneCall className="w-4 h-4" />
                Call +91 {CONTACT.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
