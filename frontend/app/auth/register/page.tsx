"use client";

import { useState } from "react";
import Link from "next/link";
import { useMouseParallax } from "../../hooks/useScrollReveal";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [step, setStep] = useState(1);
  const mousePosition = useMouseParallax(0.03);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
      return;
    }
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsLoading(false);
  };

  // Password strength
  const getPasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    return strength;
  };

  const passwordStrength = getPasswordStrength(formData.password);
  const strengthColors = ["bg-red-500", "bg-orange-500", "bg-yellow-500", "bg-emerald-500"];
  const strengthTexts = ["Yếu", "Trung bình", "Khá", "Mạnh"];

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Image */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-300 ease-out"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1583417319070-4a69db38a482?q=80&w=2070')`,
            transform: `scale(1.1) translate(${mousePosition.x}px, ${mousePosition.y}px)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/80 to-sky-600/80" />
        
        {/* Floating elements */}
        <div 
          className="absolute top-32 right-20 w-40 h-40 bg-white/10 rounded-full blur-3xl"
          style={{ transform: `translate(${mousePosition.x * 2}px, ${mousePosition.y * 2}px)` }}
        />
        <div 
          className="absolute bottom-20 left-20 w-32 h-32 bg-white/10 rounded-full blur-2xl"
          style={{ transform: `translate(${mousePosition.x * -2}px, ${mousePosition.y * -2}px)` }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center p-12 text-white">
          <div className="max-w-md">
            <h2 className="text-4xl font-bold mb-4 animate-fade-in-up">
              Bắt đầu hành trình của bạn
            </h2>
            <p className="text-white/90 text-lg mb-8 animate-fade-in-up delay-100">
              Tham gia cộng đồng hơn 10,000 người dùng đang khám phá Việt Nam mỗi ngày.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 animate-fade-in-up delay-200">
              {[
                { value: "500+", label: "Điểm đến" },
                { value: "10K+", label: "Người dùng" },
                { value: "50K+", label: "Đánh giá" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-bold">{stat.value}</div>
                  <div className="text-white/70 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Testimonial */}
            <div className="mt-12 p-6 bg-white/10 backdrop-blur-sm rounded-2xl animate-fade-in-up delay-300">
              <p className="text-white/90 italic mb-4">
                "DuLichAI đã giúp tôi khám phá những địa điểm tuyệt vời mà tôi chưa từng biết đến!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full"></div>
                <div>
                  <div className="font-medium">Nguyễn Minh Anh</div>
                  <div className="text-white/60 text-sm">Travel Blogger</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-emerald-100 to-sky-100 rounded-full blur-3xl opacity-60 -translate-y-1/2 -translate-x-1/2" />
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-gradient-to-br from-orange-100 to-pink-100 rounded-full blur-3xl opacity-60 translate-y-1/2 translate-x-1/2" />

        <div className="w-full max-w-md relative z-10">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 mb-8 group">
            <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-emerald-500 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 shadow-lg shadow-sky-500/30">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-sky-600 to-emerald-600 bg-clip-text text-transparent">
              DuLichAI
            </span>
          </Link>

          {/* Progress Steps */}
          <div className="flex items-center gap-4 mb-8 animate-fade-in-up">
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold transition-all duration-300 ${
                step >= 1 ? "bg-gradient-to-r from-sky-500 to-emerald-500 text-white" : "bg-gray-200 text-gray-500"
              }`}>
                {step > 1 ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : "1"}
              </div>
              <span className={`text-sm font-medium ${step >= 1 ? "text-gray-900" : "text-gray-400"}`}>
                Thông tin
              </span>
            </div>
            <div className={`flex-1 h-1 rounded-full transition-all duration-500 ${step > 1 ? "bg-gradient-to-r from-sky-500 to-emerald-500" : "bg-gray-200"}`}></div>
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold transition-all duration-300 ${
                step >= 2 ? "bg-gradient-to-r from-sky-500 to-emerald-500 text-white" : "bg-gray-200 text-gray-500"
              }`}>
                2
              </div>
              <span className={`text-sm font-medium ${step >= 2 ? "text-gray-900" : "text-gray-400"}`}>
                Bảo mật
              </span>
            </div>
          </div>

          {/* Welcome Text */}
          <div className="mb-8 animate-fade-in-up delay-100">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {step === 1 ? "Tạo tài khoản mới 🚀" : "Thiết lập mật khẩu 🔐"}
            </h1>
            <p className="text-gray-600">
              {step === 1 
                ? "Điền thông tin của bạn để bắt đầu" 
                : "Tạo mật khẩu an toàn cho tài khoản"}
            </p>
          </div>

          {step === 1 && (
            <>
              {/* Social Login */}
              <div className="space-y-3 mb-6 animate-fade-in-up delay-200">
                <button className="w-full flex items-center justify-center gap-3 px-4 py-3 border-2 border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all duration-300 group hover:scale-[1.02] hover:shadow-md">
                  <svg className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span className="font-medium text-gray-700">Đăng ký với Google</span>
                </button>

                <button className="w-full flex items-center justify-center gap-3 px-4 py-3 border-2 border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all duration-300 group hover:scale-[1.02] hover:shadow-md">
                  <svg className="w-5 h-5 text-[#1877F2] transition-transform duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  <span className="font-medium text-gray-700">Đăng ký với Facebook</span>
                </button>
              </div>

              {/* Divider */}
              <div className="relative mb-6 animate-fade-in-up delay-300">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500">hoặc đăng ký với email</span>
                </div>
              </div>
            </>
          )}

          {/* Register Form */}
          <form onSubmit={handleSubmit} className="space-y-5 animate-fade-in-up delay-400">
            {step === 1 ? (
              <>
                {/* Full Name Field */}
                <div className="relative">
                  <label className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                    focusedField === "fullName" || formData.fullName 
                      ? "-top-2.5 text-xs bg-white px-1 text-sky-600" 
                      : "top-3.5 text-gray-400"
                  }`}>
                    Họ và tên
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => handleChange("fullName", e.target.value)}
                    onFocus={() => setFocusedField("fullName")}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full px-4 py-3.5 border-2 rounded-xl outline-none transition-all duration-300 ${
                      focusedField === "fullName" 
                        ? "border-sky-500 shadow-lg shadow-sky-500/20" 
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  />
                </div>

                {/* Email Field */}
                <div className="relative">
                  <label className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                    focusedField === "email" || formData.email 
                      ? "-top-2.5 text-xs bg-white px-1 text-sky-600" 
                      : "top-3.5 text-gray-400"
                  }`}>
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full px-4 py-3.5 border-2 rounded-xl outline-none transition-all duration-300 ${
                      focusedField === "email" 
                        ? "border-sky-500 shadow-lg shadow-sky-500/20" 
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  />
                </div>
              </>
            ) : (
              <>
                {/* Password Field */}
                <div className="relative">
                  <label className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                    focusedField === "password" || formData.password 
                      ? "-top-2.5 text-xs bg-white px-1 text-sky-600" 
                      : "top-3.5 text-gray-400"
                  }`}>
                    Mật khẩu
                  </label>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => handleChange("password", e.target.value)}
                    onFocus={() => setFocusedField("password")}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full px-4 py-3.5 pr-12 border-2 rounded-xl outline-none transition-all duration-300 ${
                      focusedField === "password" 
                        ? "border-sky-500 shadow-lg shadow-sky-500/20" 
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>

                {/* Password Strength */}
                {formData.password && (
                  <div className="space-y-2 animate-fade-in-up">
                    <div className="flex gap-1">
                      {[0, 1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                            i < passwordStrength ? strengthColors[passwordStrength - 1] : "bg-gray-200"
                          }`}
                        />
                      ))}
                    </div>
                    <p className={`text-xs ${passwordStrength > 0 ? strengthColors[passwordStrength - 1].replace("bg-", "text-") : "text-gray-400"}`}>
                      Độ mạnh: {passwordStrength > 0 ? strengthTexts[passwordStrength - 1] : "Nhập mật khẩu"}
                    </p>
                  </div>
                )}

                {/* Confirm Password Field */}
                <div className="relative">
                  <label className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                    focusedField === "confirmPassword" || formData.confirmPassword 
                      ? "-top-2.5 text-xs bg-white px-1 text-sky-600" 
                      : "top-3.5 text-gray-400"
                  }`}>
                    Xác nhận mật khẩu
                  </label>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={(e) => handleChange("confirmPassword", e.target.value)}
                    onFocus={() => setFocusedField("confirmPassword")}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full px-4 py-3.5 pr-12 border-2 rounded-xl outline-none transition-all duration-300 ${
                      focusedField === "confirmPassword" 
                        ? "border-sky-500 shadow-lg shadow-sky-500/20" 
                        : formData.confirmPassword && formData.confirmPassword !== formData.password
                        ? "border-red-500"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showConfirmPassword ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                  {formData.confirmPassword && formData.confirmPassword !== formData.password && (
                    <p className="absolute -bottom-5 left-0 text-xs text-red-500">Mật khẩu không khớp</p>
                  )}
                </div>

                {/* Terms */}
                <label className="flex items-start gap-3 cursor-pointer group mt-6">
                  <div className="relative mt-0.5">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                    />
                    <div className="w-5 h-5 border-2 border-gray-300 rounded transition-all duration-300 peer-checked:bg-gradient-to-r peer-checked:from-sky-500 peer-checked:to-emerald-500 peer-checked:border-transparent group-hover:border-sky-400"></div>
                    <svg className="absolute top-0.5 left-0.5 w-4 h-4 text-white opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm text-gray-600">
                    Tôi đồng ý với{" "}
                    <Link href="#" className="text-sky-600 hover:underline">Điều khoản sử dụng</Link>
                    {" "}và{" "}
                    <Link href="#" className="text-sky-600 hover:underline">Chính sách bảo mật</Link>
                  </span>
                </label>
              </>
            )}

            {/* Buttons */}
            <div className="flex gap-3 pt-2">
              {step === 2 && (
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-6 py-4 border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300 hover:scale-[1.02]"
                >
                  Quay lại
                </button>
              )}
              <button
                type="submit"
                disabled={isLoading || (step === 2 && !agreeTerms)}
                className="relative flex-1 py-4 bg-gradient-to-r from-sky-500 to-emerald-500 text-white rounded-xl font-semibold hover:shadow-xl hover:shadow-sky-500/30 transition-all duration-300 hover:scale-[1.02] hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden group"
              >
                <span className={`flex items-center justify-center gap-2 transition-all duration-300 ${isLoading ? "opacity-0" : "opacity-100"}`}>
                  {step === 1 ? "Tiếp tục" : "Tạo tài khoản"}
                  <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                {isLoading && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  </div>
                )}
              </button>
            </div>
          </form>

          {/* Login Link */}
          <p className="mt-8 text-center text-gray-600 animate-fade-in-up delay-500">
            Đã có tài khoản?{" "}
            <Link href="/auth/login" className="text-sky-600 hover:text-sky-700 font-semibold hover:underline transition-colors">
              Đăng nhập
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
