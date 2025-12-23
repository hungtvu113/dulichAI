"use client";

import { useState, useEffect } from "react";
import AnimatedSection from "./AnimatedSection";

const testimonials = [
  {
    id: 1,
    name: "Nguyễn Minh Anh",
    avatar: "https://i.pravatar.cc/150?img=1",
    role: "Travel Blogger",
    content: "DuLichAI đã giúp tôi khám phá những địa điểm tuyệt vời mà tôi chưa từng biết đến. Gợi ý AI thực sự chính xác với sở thích của tôi!",
    rating: 5,
    destination: "Hạ Long",
  },
  {
    id: 2,
    name: "Trần Văn Hùng",
    avatar: "https://i.pravatar.cc/150?img=3",
    role: "Doanh nhân",
    content: "Tiết kiệm rất nhiều thời gian lên kế hoạch. Lịch trình được tạo tự động rất hợp lý và chi tiết. Highly recommend!",
    rating: 5,
    destination: "Đà Nẵng",
  },
  {
    id: 3,
    name: "Lê Thị Hương",
    avatar: "https://i.pravatar.cc/150?img=5",
    role: "Giáo viên",
    content: "Gia đình tôi đã có chuyến đi tuyệt vời nhờ DuLichAI. Các gợi ý về nhà hàng và khách sạn đều rất phù hợp với ngân sách.",
    rating: 5,
    destination: "Phú Quốc",
  },
];

const stats = [
  { value: 98, suffix: "%", label: "Khách hàng hài lòng" },
  { value: 50, suffix: "K+", label: "Đánh giá tích cực" },
  { value: 4.9, suffix: "/5", label: "Điểm đánh giá" },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!isVisible) return;
    
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current * 10) / 10);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value, isVisible]);

  return (
    <span 
      className="text-3xl md:text-4xl font-bold text-sky-600"
      ref={(el) => {
        if (el) {
          const observer = new IntersectionObserver(
            ([entry]) => {
              if (entry.isIntersecting) {
                setIsVisible(true);
                observer.disconnect();
              }
            },
            { threshold: 0.5 }
          );
          observer.observe(el);
        }
      }}
    >
      {count}{suffix}
    </span>
  );
}

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="reviews" className="py-20 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <AnimatedSection animation="fade-up" className="text-center mb-16">
          <span className="text-sky-600 font-semibold text-sm uppercase tracking-wider">
            Đánh giá
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
            Khách Hàng Nói Gì Về <span className="gradient-text-animated">Chúng Tôi</span>
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Hàng nghìn người dùng đã tin tưởng DuLichAI cho những chuyến đi của họ
          </p>
        </AnimatedSection>

        {/* Stats */}
        <AnimatedSection animation="fade-up" delay={100} className="mb-16">
          <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto">
            {stats.map((stat, index) => (
              <div 
                key={stat.label}
                className="text-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
              >
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <p className="text-gray-600 text-sm mt-2 group-hover:text-sky-600 transition-colors duration-300">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection
              key={testimonial.id}
              animation="fade-up"
              delay={200 + index * 100}
            >
              <div 
                className={`bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer group hover:-translate-y-2 ${
                  activeIndex === index ? "ring-2 ring-sky-500 shadow-lg shadow-sky-500/20" : ""
                }`}
                onMouseEnter={() => setActiveIndex(index)}
              >
                {/* Quote icon */}
                <div className="mb-4 text-sky-500/20 group-hover:text-sky-500/40 transition-colors duration-300">
                  <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg 
                      key={i} 
                      className="w-5 h-5 text-yellow-400 fill-current transition-transform duration-300 hover:scale-125"
                      style={{ animationDelay: `${i * 100}ms` }}
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Content */}
                <p className="text-gray-600 mb-6 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover ring-2 ring-transparent group-hover:ring-sky-500 transition-all duration-300"
                    />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 group-hover:text-sky-600 transition-colors duration-300">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>

                {/* Destination Tag */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <span className="inline-flex items-center gap-1 text-sm text-sky-600 group-hover:text-emerald-600 transition-colors duration-300">
                    <svg className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    Đã đi {testimonial.destination}
                  </span>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === index 
                  ? "w-8 bg-gradient-to-r from-sky-500 to-emerald-500" 
                  : "w-2 bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>

        {/* Trust Badges */}
        
      </div>
    </section>
  );
}
