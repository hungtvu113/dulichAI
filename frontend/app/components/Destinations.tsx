"use client";

import { useState } from "react";
import AnimatedSection from "./AnimatedSection";

const destinations = [
  {
    id: 1,
    name: "Vịnh Hạ Long",
    location: "Quảng Ninh",
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=800",
    rating: 4.9,
    reviews: 2840,
    price: "2.500.000đ",
    tag: "Di sản UNESCO",
  },
  {
    id: 2,
    name: "Phố cổ Hội An",
    location: "Quảng Nam",
    image: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?q=80&w=800",
    rating: 4.8,
    reviews: 3120,
    price: "1.800.000đ",
    tag: "Phổ biến",
  },
  {
    id: 3,
    name: "Sapa",
    location: "Lào Cai",
    image: "https://images.unsplash.com/photo-1570366583862-f91883984fde?q=80&w=800",
    rating: 4.7,
    reviews: 1950,
    price: "2.200.000đ",
    tag: "Núi rừng",
  },
  {
    id: 4,
    name: "Đà Lạt",
    location: "Lâm Đồng",
    image: "https://images.unsplash.com/photo-1555921015-5532091f6026?q=80&w=800",
    rating: 4.8,
    reviews: 4200,
    price: "1.500.000đ",
    tag: "Lãng mạn",
  },
  {
    id: 5,
    name: "Phú Quốc",
    location: "Kiên Giang",
    image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=800",
    rating: 4.9,
    reviews: 3800,
    price: "3.200.000đ",
    tag: "Biển đảo",
  },
  {
    id: 6,
    name: "Ninh Bình",
    location: "Ninh Bình",
    image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?q=80&w=800",
    rating: 4.6,
    reviews: 1680,
    price: "1.200.000đ",
    tag: "Di sản",
  },
];

const tabs = ["Tất cả", "Biển đảo", "Núi rừng", "Di sản", "Thành phố"];

export default function Destinations() {
  const [activeTab, setActiveTab] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section id="destinations" className="py-20 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <AnimatedSection animation="fade-up" className="text-center mb-12">
          <span className="text-sky-600 font-semibold text-sm uppercase tracking-wider inline-block animate-pulse-slow">
            Khám phá
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
            Điểm Đến <span className="gradient-text-animated">Nổi Bật</span>
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Những địa điểm du lịch được yêu thích nhất Việt Nam, được AI gợi ý dựa trên hàng nghìn đánh giá
          </p>
        </AnimatedSection>

        {/* Filter Tabs */}
        <AnimatedSection animation="fade-up" delay={100} className="flex flex-wrap justify-center gap-3 mb-10">
          {tabs.map((tab, index) => (
            <button
              key={tab}
              onClick={() => setActiveTab(index)}
              className={`px-5 py-2 rounded-full font-medium transition-all duration-300 hover:scale-105 ${
                activeTab === index
                  ? "bg-gradient-to-r from-sky-500 to-emerald-500 text-white shadow-lg shadow-sky-500/30 scale-105"
                  : "bg-white text-gray-600 hover:bg-sky-50 hover:text-sky-600 shadow-sm"
              }`}
            >
              {tab}
            </button>
          ))}
        </AnimatedSection>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest, index) => (
            <AnimatedSection
              key={dest.id}
              animation="fade-up"
              delay={index * 100}
            >
              <div
                className={`group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer hover-lift ${
                  hoveredCard === dest.id ? "scale-[1.02]" : ""
                }`}
                onMouseEnter={() => setHoveredCard(dest.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Overlay gradient on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-sky-600 shadow-lg transition-transform duration-300 group-hover:scale-110">
                      {dest.tag}
                    </span>
                  </div>
                  
                  <button className="absolute top-4 right-4 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all duration-300 hover:scale-110 group/heart">
                    <svg className="w-5 h-5 text-gray-600 group-hover/heart:text-red-500 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>

                  {/* Quick view button on hover */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                    <button className="px-4 py-2 bg-white/95 backdrop-blur-sm rounded-full text-sm font-medium text-gray-800 hover:bg-white transition-colors shadow-lg">
                      Xem nhanh
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-center gap-1 text-gray-500 text-sm mb-2 group-hover:text-sky-500 transition-colors duration-300">
                    <svg className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>{dest.location}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-sky-600 transition-colors duration-300">
                    {dest.name}
                  </h3>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <svg className="w-4 h-4 text-yellow-400 fill-current animate-pulse-slow" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="font-semibold text-gray-900">{dest.rating}</span>
                      </div>
                      <span className="text-gray-400 text-sm">({dest.reviews.toLocaleString()} đánh giá)</span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-gray-500">Từ</span>
                      <p className="text-lg font-bold bg-gradient-to-r from-sky-600 to-emerald-600 bg-clip-text text-transparent">
                        {dest.price}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* View All Button */}
        <AnimatedSection animation="fade-up" delay={600} className="text-center mt-12">
          <button className="group px-8 py-3 border-2 border-sky-500 text-sky-600 rounded-full font-semibold hover:bg-gradient-to-r hover:from-sky-500 hover:to-emerald-500 hover:text-white hover:border-transparent transition-all duration-300 hover:shadow-lg hover:shadow-sky-500/30 hover:scale-105">
            <span className="flex items-center gap-2">
              Xem tất cả điểm đến
              <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </button>
        </AnimatedSection>
      </div>
    </section>
  );
}
