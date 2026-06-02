import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/calculator", label: "Calculator" },
  { to: "/snapshot", label: "Snapshot" },
  { to: "/first-time-buyer-guide", label: "First-Time Buyer" },
  { to: "/remortgage-guide", label: "Remortgage" },
  { to: "/faqs", label: "FAQs" },
  { to: "/contact", label: "Contact" },
];

export const Header = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-[#F7FAF9]/90 border-b border-[#DCE7E3]">
      <div className="mp-container flex items-center gap-6 justify-between py-3.5">
        <Link to="/" className="flex items-center gap-2 shrink-0" data-testid="brand-logo">
          <span className="font-sora font-bold tracking-tight text-[#0F766E] text-2xl">Mortgage<span className="text-[#10B981]">Path</span></span>
        </Link>
        <nav className="hidden lg:flex items-center gap-6 xl:gap-7">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              data-testid={`nav-${l.label.toLowerCase().replace(/[^a-z]+/g, "-")}`}
              className={({ isActive }) =>
                `text-[13px] font-medium tracking-tight transition-colors whitespace-nowrap ${isActive ? "text-[#0B5F58]" : "text-[#475569] hover:text-[#0F766E]"}`
              }
              end={l.to === "/"}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden lg:block">
          <Link to="/snapshot" className="mp-btn-primary text-sm" data-testid="header-cta-snapshot">
            Start free check <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <button
          className="lg:hidden p-2 rounded-lg border border-[#DCE7E3] text-[#0F766E] hover:bg-[#0F766E]/5 transition-colors"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          data-testid="mobile-menu-toggle"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
      {open && (
        <>
          <div className="lg:hidden fixed inset-0 top-[100px] bg-black/30 backdrop-blur-sm z-30" onClick={() => setOpen(false)} aria-hidden="true" />
          <div className="lg:hidden border-t border-[#DCE7E3] bg-white relative z-40 shadow-lg">
            <div className="mp-container py-5 flex flex-col gap-1">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  end={l.to === "/"}
                  className={({ isActive }) =>
                    `py-2.5 text-base font-medium transition-colors ${isActive ? "text-[#0B5F58]" : "text-[#0B1220] hover:text-[#0F766E]"}`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <Link to="/snapshot" onClick={() => setOpen(false)} className="mp-btn-primary justify-center mt-3" data-testid="mobile-cta-snapshot">
                Start free mortgage check <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </>
      )}
    </header>
  );
};

export default Header;
