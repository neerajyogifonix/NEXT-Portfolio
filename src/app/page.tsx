"use client";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, AdaptiveDpr, AdaptiveEvents, PerformanceMonitor } from "@react-three/drei";
import Scene from "./../components/Scene";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import Header from "./../components/Header";
import Footer from "./../components/Footer";
import Link from "next/link";
import { useEffect, useState, Suspense, useCallback } from "react";

// Lazy load the 3D scene for better initial load
function Scene3D({ dpr }: { dpr: number }) {
  return (
    <Suspense fallback={null}>
      <OrbitControls 
        autoRotate 
        autoRotateSpeed={0.8} 
        enableZoom={false} 
        enablePan={false}
        enableDamping={true}
        dampingFactor={0.05}
      />
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#6366f1" />
      <pointLight position={[-10, -10, -10]} intensity={0.8} color="#a855f7" />
      <Scene />
      <EffectComposer multisampling={0}>
        <Bloom
          mipmapBlur
          intensity={1.5}
          luminanceThreshold={0.2}
          luminanceSmoothing={0.9}
          levels={3}
        />
      </EffectComposer>
    </Suspense>
  );
}

export default function Home() {
  const [dpr, setDpr] = useState(1);
  const [showCanvas, setShowCanvas] = useState(false);

  // Delay canvas render to improve initial load
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    // Small delay before showing canvas for smoother initial load
    const timer = setTimeout(() => setShowCanvas(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handlePerformanceIncline = useCallback(() => {
    setDpr(Math.min(dpr + 0.1, 1.5));
  }, [dpr]);

  const handlePerformanceDecline = useCallback(() => {
    setDpr(Math.max(dpr - 0.1, 0.5));
  }, [dpr]);

  return (
    <div className="w-full bg-black overflow-hidden" style={{ width: '100%', backgroundColor: '#000000', margin: 0, padding: 0, overflow: 'hidden' }}>
      <Header />

      {/* Hero Section with 3D Canvas */}
      <section className="relative w-full min-h-screen flex items-center justify-center pt-16">
        <div className="absolute inset-0 z-0">
          {showCanvas && (
            <Canvas 
              flat 
              camera={{ fov: 35 }}
              dpr={dpr}
              performance={{ min: 0.5, max: 1 }}
              gl={{ 
                antialias: false,
                powerPreference: "high-performance",
                stencil: false,
                depth: true
              }}
            >
              <PerformanceMonitor
                onIncline={handlePerformanceIncline}
                onDecline={handlePerformanceDecline}
                flipflops={3}
                onFallback={() => setDpr(0.5)}
              >
                <AdaptiveDpr pixelated />
                <AdaptiveEvents />
                <Scene3D dpr={dpr} />
              </PerformanceMonitor>
            </Canvas>
          )}
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black pointer-events-none"></div>
          {/* Optimized gradient circles - removed expensive blur animations */}
          <div className="absolute top-20 left-10 w-96 h-96 bg-indigo-500/15 rounded-full blur-2xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/15 rounded-full blur-2xl"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div className="mb-8 inline-block animate-fade-in">
            <div className="px-6 py-2 rounded-full border border-indigo-500/50 bg-indigo-500/10 backdrop-blur-sm hover:bg-indigo-500/20 transition-all duration-300">
              <span className="text-sm font-semibold text-indigo-300">✨ Award-Winning 3D Design Studio</span>
            </div>
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 text-white leading-tight tracking-tight animate-slide-up">
            Creative <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient">3D</span>
            <br /> 
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Experiences</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed max-w-3xl mx-auto animate-fade-in" style={{animationDelay: '0.2s'}}>
            Transform your digital presence with cutting-edge 3D web experiences that captivate, engage, and convert
          </p>
          
          <div className="flex gap-6 justify-center flex-wrap animate-fade-in" style={{animationDelay: '0.4s'}}>
            <Link href="/projects" className="group px-10 py-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 text-white rounded-xl font-bold hover:shadow-2xl hover:shadow-indigo-500/50 transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 relative overflow-hidden">
              <span className="relative z-10 flex items-center gap-2">
                View Our Work
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </Link>
            <Link href="/contact" className="group px-10 py-4 border-2 border-indigo-500/50 text-indigo-300 rounded-xl font-bold hover:bg-indigo-500/10 hover:border-indigo-400 transition-all duration-300 backdrop-blur-sm hover:scale-105 hover:-translate-y-1 transform">
              <span className="flex items-center gap-2">
                Start a Project
                <svg className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </span>
            </Link>
          </div>

          {/* Scroll Indicator */}
          <div className="mt-20 flex justify-center opacity-70 hover:opacity-100 transition-opacity cursor-pointer animate-fade-in" style={{animationDelay: '0.6s'}} onClick={() => document.getElementById('features')?.scrollIntoView()}>
            <div className="flex flex-col items-center gap-3">
              <span className="text-sm text-gray-400 font-semibold tracking-wider uppercase">Discover More</span>
              <div className="w-6 h-10 border-2 border-indigo-500/50 rounded-full flex justify-center p-2">
                <div className="w-1 h-3 bg-indigo-500 rounded-full animate-bounce"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 px-6 bg-black relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-900/10 via-transparent to-purple-900/10 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-20">
            <span className="text-indigo-400 font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
            <h2 className="text-5xl md:text-6xl font-black text-white mt-4 mb-6">
              Unmatched <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Excellence</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Combining cutting-edge technology with creative brilliance to deliver exceptional results
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🚀",
                title: "Blazing Fast Performance",
                desc: "Optimized 3D rendering with 60fps animations and instant page loads for seamless user experiences",
                color: "indigo"
              },
              {
                icon: "🎯",
                title: "Pixel Perfect Design",
                desc: "Meticulously crafted interfaces that look stunning on every device, from mobile to desktop",
                color: "purple"
              },
              {
                icon: "⚡",
                title: "Next-Gen Technology",
                desc: "Built with React, Three.js, and modern web standards for future-proof solutions",
                color: "pink"
              },
              {
                icon: "🎨",
                title: "Creative Innovation",
                desc: "Award-winning designs that push boundaries and set new industry standards",
                color: "indigo"
              },
              {
                icon: "📱",
                title: "Responsive Everything",
                desc: "Flawless experiences across all devices with touch-optimized interactions",
                color: "purple"
              },
              {
                icon: "🔒",
                title: "Enterprise Grade",
                desc: "Production-ready code with best practices, security, and scalability built-in",
                color: "pink"
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="group p-8 border border-gray-800 rounded-2xl hover:border-indigo-500/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-500/20 bg-gradient-to-br from-gray-900/50 to-gray-900/30 backdrop-blur-sm"
              >
                <div className="text-6xl mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-indigo-400 transition-colors">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                <div className={`mt-6 h-1 w-0 group-hover:w-full bg-gradient-to-r from-${feature.color}-500 to-${feature.color}-600 transition-all duration-500 rounded-full`}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 bg-gradient-to-b from-black via-indigo-950/10 to-black">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-indigo-400 font-semibold text-sm uppercase tracking-wider">About Us</span>
            <h2 className="text-5xl md:text-6xl font-black text-white mt-4">
              Crafting Digital <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Masterpieces</span>
            </h2>
          </div>
          
          <div className="p-10 md:p-12 border border-indigo-500/20 rounded-3xl bg-gradient-to-br from-indigo-900/10 via-purple-900/10 to-gray-900/50 backdrop-blur-sm hover:border-indigo-500/40 transition-all duration-500 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
                We're a cutting-edge <span className="text-white font-semibold">3D design studio</span> specializing in creating immersive web experiences that captivate audiences and drive results. Our team combines technical expertise with creative vision to deliver projects that exceed expectations.
              </p>
              <p className="text-lg text-gray-400 leading-relaxed mb-8">
                With <span className="text-indigo-400 font-semibold">React Three Fiber</span>, <span className="text-purple-400 font-semibold">Next.js</span>, and modern web technologies, we push the boundaries of what's possible on the web. Real-time 3D rendering, stunning visual effects, and buttery-smooth animations are just the beginning.
              </p>
              <div className="flex flex-wrap gap-3">
                {['Three.js', 'React', 'Next.js', 'WebGL', 'GSAP', 'TypeScript'].map((tech, i) => (
                  <span key={i} className="px-4 py-2 bg-indigo-500/10 border border-indigo-500/30 rounded-full text-indigo-300 text-sm font-medium hover:bg-indigo-500/20 transition-colors cursor-default">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 bg-black relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-transparent to-transparent"></div>
        
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-20">
            <span className="text-indigo-400 font-semibold text-sm uppercase tracking-wider">What We Offer</span>
            <h2 className="text-5xl md:text-6xl font-black text-white mt-4 mb-6">
              Premium <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Comprehensive solutions tailored to transform your digital presence
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "3D Web Development",
                items: ["Interactive 3D Models", "WebGL Integration", "Custom Animations", "Performance Optimization"],
                icon: "🎮",
                gradient: "from-indigo-500 to-purple-500"
              },
              {
                title: "UI/UX Design",
                items: ["Modern Interfaces", "Responsive Layouts", "User Research", "Prototyping"],
                icon: "🎨",
                gradient: "from-purple-500 to-pink-500"
              },
              {
                title: "Full-Stack Solutions",
                items: ["Next.js Applications", "API Development", "Database Design", "Cloud Deployment"],
                icon: "⚙️",
                gradient: "from-pink-500 to-rose-500"
              },
              {
                title: "Strategic Consulting",
                items: ["Technology Stack", "Architecture Planning", "Code Review", "Team Training"],
                icon: "💡",
                gradient: "from-indigo-500 to-blue-500"
              },
            ].map((service, i) => (
              <div key={i} className="group p-8 border border-gray-800 rounded-2xl hover:border-indigo-500/50 transition-all duration-500 bg-gradient-to-br from-gray-900/50 to-gray-900/30 backdrop-blur-sm hover:shadow-2xl hover:shadow-indigo-500/10">
                <div className="flex items-start gap-4 mb-6">
                  <div className={`text-5xl transform group-hover:scale-110 transition-transform duration-300`}>{service.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">{service.title}</h3>
                    <div className={`h-1 w-20 bg-gradient-to-r ${service.gradient} rounded-full group-hover:w-full transition-all duration-500`}></div>
                  </div>
                </div>
                <ul className="space-y-3">
                  {service.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-3 text-gray-300 group-hover:text-gray-200 transition-colors">
                      <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-32 px-6 bg-gradient-to-b from-black via-purple-950/10 to-black relative overflow-hidden">
        {/* Optimized background - static gradients instead of animated */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-2xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-2xl"></div>
        </div>
        
        <div className="max-w-5xl mx-auto relative">
          <div className="p-12 md:p-16 border border-indigo-500/30 rounded-3xl bg-gradient-to-br from-indigo-900/20 via-purple-900/20 to-gray-900/40 backdrop-blur-xl text-center relative overflow-hidden group hover:border-indigo-500/50 transition-all duration-500">
            {/* Shine effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
            
            <div className="relative z-10">
              <div className="inline-block mb-6">
                <span className="px-6 py-2 bg-indigo-500/20 border border-indigo-500/50 rounded-full text-indigo-300 text-sm font-semibold">
                  🚀 Let's Build Something Amazing
                </span>
              </div>
              
              <h2 className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight">
                Ready to <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Transform</span> Your Vision?
              </h2>
              
              <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
                Let's create something extraordinary together. From concept to launch, we'll bring your ideas to life with cutting-edge 3D experiences.
              </p>
              
              <div className="flex gap-6 justify-center flex-wrap">
                <Link href="/contact" className="group px-10 py-5 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-indigo-500/50 transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 relative overflow-hidden">
                  <span className="relative z-10 flex items-center gap-3">
                    Start Your Project
                    <svg className="w-6 h-6 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-rose-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </Link>
                
                <Link href="/services" className="px-10 py-5 border-2 border-indigo-500/50 text-indigo-300 rounded-xl font-bold text-lg hover:bg-indigo-500/10 hover:border-indigo-400 transition-all duration-300 backdrop-blur-sm hover:scale-105 hover:-translate-y-1 transform">
                  View Pricing
                </Link>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 mt-16 pt-12 border-t border-gray-800">
                {[
                  { number: "150+", label: "Projects Delivered" },
                  { number: "98%", label: "Client Satisfaction" },
                  { number: "24/7", label: "Support Available" }
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-2">{stat.number}</div>
                    <div className="text-gray-400 text-sm font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}


