"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, LogOut, ArrowRight } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  const isDashboard = pathname?.startsWith("/dashboard") ?? false;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <nav
      className={`w-full fixed top-0 left-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-cyan-300 shadow-lg" : "bg-cyan-200"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        
        {/* Logo */}
        <Link href="/" className="text-3xl font-extrabold italic">
          caRebot
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/faq">FAQ</Link>
          <Link href="/about">About</Link>

          {isDashboard ? (
            // ✅ SHOW DASHBOARD BUTTON
            <Link href="/dashboard">
              <button className="flex items-center gap-2 px-6 py-2 rounded-full border">
                Dashboard <ArrowRight size={16} />
              </button>
            </Link>
          ) : user ? (
            // ✅ LOGOUT (if logged in)
            <button
              onClick={logout}
              className="flex items-center gap-2 px-4 py-2 border rounded-md"
            >
              <LogOut size={16} /> Logout
            </button>
          ) : (
            // ✅ AUTH BUTTONS
            <div className="flex gap-4">
              <Link href="/signin">
                <button className="flex items-center gap-2 px-6 py-2 rounded-full border border-gray-500 hover:bg-gray-100 transition">
                  Sign In <ArrowRight size={16} />
                </button>
              </Link>

              <Link href="/signup">
                <button className="flex items-center gap-2 px-6 py-2 rounded-full bg-gradient-to-r from-cyan-300 to-teal-300 shadow-md hover:scale-105 transition">
                  Signup <ArrowRight size={18} />
                </button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile */}
        <div className="md:hidden">
          <button onClick={toggleMobileMenu}>
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-cyan-200 py-4 flex flex-col items-center gap-4">
          <Link href="/faq" onClick={toggleMobileMenu}>
            FAQ
          </Link>
          <Link href="/about" onClick={toggleMobileMenu}>
            About
          </Link>

          {isDashboard ? (
            <Link href="/dashboard" onClick={toggleMobileMenu}>
              Dashboard
            </Link>
          ) : user ? (
            <button onClick={logout}>Logout</button>
          ) : (
            <>
              <Link href="/signin" onClick={toggleMobileMenu}>
                Sign In
              </Link>
              <Link href="/signup" onClick={toggleMobileMenu}>
                Get Started Free
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}