import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  Menu,
  PenTool,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useStore } from "../../context/StoreContext";
import { NAV_LINKS, SITE_INFO } from "../../data/siteData";
import { AnnouncementBar } from "./AnnouncementBar";

export function Header() {
  const { cartCount, wishlistCount, setIsSearchOpen, setIsCartDrawerOpen } =
    useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full">
      <AnnouncementBar />

      <div
        className={`w-full bg-white/95 backdrop-blur-md border-b border-line transition-shadow duration-300 ${
          scrolled ? "shadow-[var(--shadow-header)]" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-[84px] flex items-center justify-between gap-4">
            {/* Brand */}
            <Link
              to="/"
              className="flex items-center gap-2.5 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange rounded-xl"
              aria-label={`${SITE_INFO.name} home`}
            >
              <img src="images/logo.png" alt="logo" className="w-38" />
              
            </Link>

            {/* Desktop Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden xl:flex items-center gap-1"
            >
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `relative px-3 py-2 text-[13.5px] font-semibold rounded-full transition-colors whitespace-nowrap ${
                      isActive
                        ? "text-cream-soft bg-royal"
                        : "text-ink-muted hover:text-cream-soft/60 hover:bg-royal"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            {/* Compact Desktop Navigation (lg to xl) */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex xl:hidden items-center gap-0.5"
            >
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `px-2.5 py-1.5 text-[12.5px] font-semibold rounded-full transition-colors whitespace-nowrap ${
                      isActive
                        ? "text-cream-soft bg-royal"
                        : "text-ink-muted hover:text-cream-soft/60 hover:bg-royal"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            {/* Utility Icons */}
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                aria-label="Open search"
                className="h-10 w-10 rounded-full flex items-center justify-center text-royal hover:bg-cream-soft transition-colors cursor-pointer"
              >
                <Search className="h-[19px] w-[19px]" />
              </button>

              <Link
                to="/account"
                aria-label={`Wishlist (${wishlistCount} saved)`}
                className="relative h-10 w-10 rounded-full flex items-center justify-center text-royal hover:bg-cream-soft transition-colors"
              >
                <Heart className="h-[19px] w-[19px]" />
                {wishlistCount > 0 && (
                  <span className="absolute top-1.5 right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-orange text-ink text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <button
                type="button"
                onClick={() => setIsCartDrawerOpen(true)}
                aria-label={`Open shopping cart (${cartCount} items)`}
                className="relative h-10 w-10 rounded-full flex items-center justify-center text-royal hover:bg-cream-soft transition-colors cursor-pointer"
              >
                <ShoppingBag className="h-[19px] w-[19px]" />
                {cartCount > 0 && (
                  <span className="absolute top-1.5 right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-royal text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {cartCount}
                  </span>
                )}
              </button>

              <Link
                to="/account"
                aria-label="My account"
                className="hidden sm:flex h-10 w-10 rounded-full items-center justify-center text-royal hover:bg-cream-soft transition-colors"
              >
                <User className="h-[19px] w-[19px]" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={
                  mobileOpen ? "Close navigation menu" : "Open navigation menu"
                }
                aria-expanded={mobileOpen}
                className="lg:hidden h-10 w-10 rounded-full flex items-center justify-center text-royal bg-cream-soft hover:bg-cream transition-colors cursor-pointer ml-1"
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="lg:hidden relative z-40">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-royal-dark/40 backdrop-blur-xs -z-10"
            />
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 right-0 top-0 bg-white border-b border-line shadow-xl px-4 py-5 max-h-[calc(100vh-120px)] overflow-y-auto"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/"}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `px-4 py-3 rounded-xl text-[15px] font-semibold transition-colors ${
                        isActive
                          ? "bg-cream text-royal"
                          : "text-ink hover:bg-cream-soft hover:text-royal"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <Link
                  to="/account"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 px-4 py-3 rounded-xl text-[15px] font-semibold text-royal bg-cream-soft flex items-center gap-2.5"
                >
                  <User className="h-4 w-4" />
                  My Account
                </Link>
              </div>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
