"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? "bg-white/95 backdrop-blur-md shadow-lg py-2" 
          : "bg-transparent py-4"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className={`w-10 h-10 bg-gradient-to-br from-sky-500 to-emerald-500 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 ${isScrolled ? "" : "shadow-lg shadow-sky-500/30"}`}>
              <svg className="w-6 h-6 text-white transition-transform duration-300 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className={`text-xl font-bold transition-all duration-300 ${
              isScrolled 
                ? "bg-gradient-to-r from-sky-600 to-emerald-600 bg-clip-text text-transparent" 
                : "text-white drop-shadow-lg"
            }`}>
              DuLichAI
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {["Điểm đến", "Tính năng", "Đánh giá", "Liên hệ"].map((item, index) => (
              <Link 
                key={item}
                href={`#${["destinations", "features", "reviews", "contact"][index]}`} 
                className={`relative font-medium transition-all duration-300 hover:scale-105 underline-animation ${
                  isScrolled ? "text-gray-600 hover:text-sky-600" : "text-white/90 hover:text-white"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {item}
              </Link>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link 
              href="/auth/login"
              className={`px-4 py-2 font-medium transition-all duration-300 hover:scale-105 ${
                isScrolled ? "text-gray-700 hover:text-sky-600" : "text-white/90 hover:text-white"
              }`}
            >
              Đăng nhập
            </Link>
            <Link 
              href="/auth/register"
              className="px-5 py-2 bg-gradient-to-r from-sky-500 to-emerald-500 text-white rounded-full font-medium hover:shadow-lg hover:shadow-sky-500/30 transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 btn-ripple"
            >
              Đăng ký
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-2 transition-colors duration-300 ${isScrolled ? "text-gray-700" : "text-white"}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span className={`w-full h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`w-full h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? "opacity-0 scale-0" : ""}`} />
              <span className={`w-full h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}>
          <div className="py-4 mt-4 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl">
            <div className="flex flex-col gap-1 stagger-children">
              {["Điểm đến", "Tính năng", "Đánh giá", "Liên hệ"].map((item, index) => (
                <Link 
                  key={item}
                  href={`#${["destinations", "features", "reviews", "contact"][index]}`} 
                  className="px-4 py-3 text-gray-600 hover:bg-gradient-to-r hover:from-sky-50 hover:to-emerald-50 hover:text-sky-600 rounded-lg transition-all duration-300 mx-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </Link>
              ))}
              <div className="flex gap-2 px-4 pt-3 mt-2 border-t border-gray-100 mx-2">
                <Link 
                  href="/auth/login"
                  className="flex-1 py-2.5 border-2 border-sky-500 text-sky-600 rounded-full font-medium hover:bg-sky-50 transition-all duration-300 text-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Đăng nhập
                </Link>
                <Link 
                  href="/auth/register"
                  className="flex-1 py-2.5 bg-gradient-to-r from-sky-500 to-emerald-500 text-white rounded-full font-medium hover:shadow-lg transition-all duration-300 text-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Đăng ký
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
