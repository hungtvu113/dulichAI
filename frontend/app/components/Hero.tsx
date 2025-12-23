"use client";

import { useState, useEffect } from "react";
import { useMouseParallax } from "../hooks/useScrollReveal";

const typingTexts = ["Hạ Long", "Đà Nẵng", "Phú Quốc", "Sapa", "Hội An"];

// Pre-defined particle positions to avoid hydration mismatch
const particles = [
  { left: 5, top: 10, speed: 1.2 },
  { left: 15, top: 25, speed: 2.1 },
  { left: 25, top: 60, speed: 1.5 },
  { left: 35, top: 15, speed: 2.8 },
  { left: 45, top: 80, speed: 1.8 },
  { left: 55, top: 35, speed: 2.3 },
  { left: 65, top: 70, speed: 1.4 },
  { left: 75, top: 20, speed: 2.6 },
  { left: 85, top: 55, speed: 1.9 },
  { left: 95, top: 40, speed: 2.2 },
  { left: 10, top: 85, speed: 1.6 },
  { left: 20, top: 45, speed: 2.4 },
  { left: 30, top: 90, speed: 1.3 },
  { left: 40, top: 30, speed: 2.7 },
  { left: 50, top: 65, speed: 1.7 },
  { left: 60, top: 5, speed: 2.0 },
  { left: 70, top: 50, speed: 2.5 },
  { left: 80, top: 75, speed: 1.1 },
  { left: 90, top: 95, speed: 2.9 },
  { left: 12, top: 72, speed: 1.4 },
];

export default function Hero() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const mousePosition = useMouseParallax(0.08); // Tăng intensity để rõ hơn

  // Typing effect
  useEffect(() => {
    const currentWord = typingTexts[currentTextIndex];
    
    if (isTyping) {
      if (displayText.length < currentWord.length) {
        const timeout = setTimeout(() => {
          setDisplayText(currentWord.slice(0, displayText.length + 1));
        }, 100);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => setIsTyping(false), 2000);
        return () => clearTimeout(timeout);
      }
    } else {
      if (displayText.length > 0) {
        const timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, 50);
        return () => clearTimeout(timeout);
      } else {
        setCurrentTextIndex((prev) => (prev + 1) % typingTexts.length);
        setIsTyping(true);
      }
    }
  }, [displayText, isTyping, currentTextIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-[-50px] bg-cover bg-center bg-no-repeat transition-transform duration-100 ease-out"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=2070')`,
            transform: `scale(1.15) translate(${mousePosition.x}px, ${mousePosition.y}px)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Animated Floating Elements - theo chuột */}
      <div 
        className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-sky-500/40 to-cyan-500/40 rounded-full blur-3xl animate-float pointer-events-none"
        style={{ transform: `translate(${mousePosition.x * 3}px, ${mousePosition.y * 3}px)` }}
      />
      <div 
        className="absolute bottom-40 right-20 w-48 h-48 bg-gradient-to-br from-emerald-500/40 to-teal-500/40 rounded-full blur-3xl animate-float-reverse pointer-events-none"
        style={{ animationDelay: "1s", transform: `translate(${mousePosition.x * -2}px, ${mousePosition.y * -2}px)` }}
      />
      <div 
        className="absolute top-1/3 right-1/4 w-24 h-24 bg-gradient-to-br from-orange-500/40 to-yellow-500/40 rounded-full blur-3xl animate-float-slow pointer-events-none"
        style={{ animationDelay: "2s", transform: `translate(${mousePosition.x * 2.5}px, ${mousePosition.y * 2.5}px)` }}
      />
      <div 
        className="absolute bottom-1/4 left-1/4 w-20 h-20 bg-gradient-to-br from-purple-500/40 to-pink-500/40 rounded-full blur-3xl animate-parallax pointer-events-none"
        style={{ transform: `translate(${mousePosition.x * -3}px, ${mousePosition.y * -3}px)` }}
      />
      <div 
        className="absolute top-1/2 left-10 w-16 h-16 bg-gradient-to-br from-rose-500/30 to-red-500/30 rounded-full blur-2xl pointer-events-none"
        style={{ transform: `translate(${mousePosition.x * 4}px, ${mousePosition.y * 4}px)` }}
      />
      <div 
        className="absolute top-20 right-1/3 w-28 h-28 bg-gradient-to-br from-indigo-500/30 to-blue-500/30 rounded-full blur-3xl pointer-events-none"
        style={{ transform: `translate(${mousePosition.x * -2.5}px, ${mousePosition.y * -2.5}px)` }}
      />

      {/* Animated particles - theo chuột */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/40 rounded-full transition-transform duration-300 ease-out"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              transform: `translate(${mousePosition.x * particle.speed}px, ${mousePosition.y * particle.speed}px)`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <div className="animate-fade-in-down">
          <span className="inline-block px-5 py-2.5 bg-white/10 backdrop-blur-md rounded-full text-white/90 text-sm font-medium mb-8 border border-white/20 hover:bg-white/20 transition-all duration-300 cursor-default animate-pulse-slow">
            🌟 Khám phá Việt Nam cùng AI thông minh
          </span>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          <span className="animate-fade-in-up inline-block">Hành Trình Của Bạn</span>
          <br />
          <span className="animate-fade-in-up inline-block delay-200 bg-gradient-to-r from-sky-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
            Bắt Đầu Từ Đây
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto animate-fade-in-up delay-300">
          Để AI giúp bạn khám phá những điểm đến tuyệt vời, lên kế hoạch hoàn hảo 
          và tạo nên những kỷ niệm đáng nhớ
        </p>

        {/* Search Box */}
        <div className="animate-fade-in-up delay-400">
          <div className="bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-2xl max-w-3xl mx-auto hover:shadow-sky-500/20 transition-all duration-500 hover:-translate-y-1">
            <div className="flex flex-col md:flex-row gap-3">
              {/* Destination Input */}
              <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl group hover:bg-sky-50 transition-colors duration-300">
                <svg className="w-5 h-5 text-sky-500 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <input
                  type="text"
                  placeholder={`Thử tìm "${displayText}|"`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-400"
                />
              </div>

              {/* Date Input */}
              <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl md:w-48 group hover:bg-sky-50 transition-colors duration-300">
                <svg className="w-5 h-5 text-sky-500 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <input
                  type="text"
                  placeholder="Chọn ngày"
                  className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-400"
                />
              </div>

              {/* Search Button */}
              <button className="px-8 py-3 bg-gradient-to-r from-sky-500 to-emerald-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-sky-500/40 transition-all duration-300 flex items-center justify-center gap-2 hover:scale-105 hover:-translate-y-0.5 btn-ripple group">
                <svg className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span>Khám phá</span>
              </button>
            </div>
          </div>
        </div>

        {/* Quick Tags */}
        <div className="mt-8 flex flex-wrap justify-center gap-3 animate-fade-in-up delay-500">
          {["🏖️ Biển đảo", "🏔️ Núi rừng", "🏛️ Di tích", "🍜 Ẩm thực", "🎭 Văn hóa"].map((tag, index) => (
            <span 
              key={tag}
              className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white/90 text-sm cursor-pointer hover:bg-white/25 hover:scale-110 transition-all duration-300 border border-white/10 hover:border-white/30"
              style={{ animationDelay: `${600 + index * 100}ms` }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          {[
            { value: "500+", label: "Điểm đến" },
            { value: "10K+", label: "Người dùng" },
            { value: "50K+", label: "Đánh giá" },
          ].map((stat, index) => (
            <div 
              key={stat.label}
              className="text-center animate-bounce-in-up group cursor-default"
              style={{ animationDelay: `${800 + index * 150}ms` }}
            >
              <div className="text-3xl md:text-4xl font-bold text-white group-hover:scale-110 transition-transform duration-300 group-hover:text-sky-300">
                {stat.value}
              </div>
              <div className="text-white/70 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce cursor-pointer group">
        <span className="text-white/50 text-xs group-hover:text-white/80 transition-colors">Cuộn xuống</span>
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center group-hover:border-white/60 transition-colors">
          <div className="w-1.5 h-3 bg-white/60 rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
