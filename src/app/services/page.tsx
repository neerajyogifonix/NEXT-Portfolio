"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Torus, TorusKnot, AdaptiveDpr } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { Suspense } from "react";

function ServiceShapes() {
  return (
    <group>
      <Torus args={[1, 0.3, 8, 16]} position={[-2, 0, 0]} rotation={[0.5, 0.5, 0]}>
        <meshBasicMaterial color="#6366f1" />
      </Torus>
      <TorusKnot args={[0.8, 0.2, 48, 8]} position={[2, 0, 0]} rotation={[0.3, 0.8, 0]}>
        <meshBasicMaterial color="#a855f7" />
      </TorusKnot>
    </group>
  );
}

export default function ServicesPage() {
  const services = [
    {
      icon: "🎨",
      title: "3D Web Development",
      description: "Create stunning interactive 3D websites that captivate your audience and stand out from the competition.",
      features: [
        "Three.js & WebGL Integration",
        "React Three Fiber Applications",
        "Custom 3D Animations",
        "Performance Optimization"
      ],
      color: "indigo"
    },
    {
      icon: "🚀",
      title: "Full-Stack Development",
      description: "End-to-end web solutions built with modern technologies for scalability and performance.",
      features: [
        "Next.js & React Applications",
        "RESTful API Development",
        "Database Design & Integration",
        "Cloud Deployment"
      ],
      color: "purple"
    },
    {
      icon: "💎",
      title: "UI/UX Design",
      description: "Beautiful, intuitive interfaces that provide seamless user experiences across all devices.",
      features: [
        "Modern Interface Design",
        "Responsive Layouts",
        "Interactive Prototypes",
        "User Research & Testing"
      ],
      color: "pink"
    },
    {
      icon: "🥽",
      title: "AR/VR Experiences",
      description: "Immersive augmented and virtual reality experiences for web and mobile platforms.",
      features: [
        "WebXR Development",
        "AR Product Visualization",
        "Virtual Showrooms",
        "360° Experiences"
      ],
      color: "indigo"
    },
    {
      icon: "⚡",
      title: "Performance Optimization",
      description: "Maximize your website's speed and efficiency for better user experience and SEO.",
      features: [
        "Code Optimization",
        "Asset Compression",
        "Lazy Loading Implementation",
        "Performance Audits"
      ],
      color: "purple"
    },
    {
      icon: "🎯",
      title: "Consulting & Strategy",
      description: "Expert guidance on technology choices, architecture, and best practices for your project.",
      features: [
        "Technology Stack Selection",
        "Architecture Planning",
        "Code Reviews",
        "Team Training"
      ],
      color: "pink"
    }
  ];

  const packages = [
    {
      name: "Starter",
      price: "$2,999",
      description: "Perfect for small businesses and startups",
      features: [
        "5-page responsive website",
        "Basic 3D elements",
        "Mobile optimization",
        "Contact form",
        "1 month support"
      ],
      highlighted: false
    },
    {
      name: "Professional",
      price: "$5,999",
      description: "Ideal for growing businesses",
      features: [
        "10-page advanced website",
        "Advanced 3D interactions",
        "CMS integration",
        "SEO optimization",
        "3 months support",
        "Performance optimization"
      ],
      highlighted: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For large-scale projects",
      features: [
        "Unlimited pages",
        "Complex 3D experiences",
        "Custom integrations",
        "Advanced analytics",
        "Priority support",
        "Dedicated team"
      ],
      highlighted: false
    }
  ];

  return (
    <div className="w-full bg-black min-h-screen" style={{ width: '100%', minHeight: '100vh', backgroundColor: '#000000', margin: 0, padding: 0 }}>
      <Header />

      {/* Hero Section */}
      <section className="relative w-full h-[60vh] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Canvas 
            camera={{ fov: 50, position: [0, 0, 5] }}
            dpr={[0.5, 1]}
            gl={{ antialias: false, powerPreference: "high-performance" }}
          >
            <Suspense fallback={null}>
              <AdaptiveDpr pixelated />
              <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.4} enableDamping dampingFactor={0.05} />
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} intensity={1} />
              <ServiceShapes />
              <EffectComposer multisampling={0}>
                <Bloom intensity={1.2} luminanceThreshold={0.2} luminanceSmoothing={0.9} levels={3} />
              </EffectComposer>
            </Suspense>
          </Canvas>
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black pointer-events-none"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div className="mb-6 inline-block">
            <span className="px-4 py-2 rounded-full border border-indigo-500/50 bg-indigo-500/10 text-indigo-300 text-sm font-semibold">
              ✨ What We Offer
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 text-white">
            Our <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Services</span>
          </h1>
          <p className="text-xl text-gray-300">
            Comprehensive solutions for your digital needs
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-6 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <div
                key={i}
                className="p-8 border border-gray-800 rounded-xl hover:border-indigo-500/50 transition-all duration-300 group"
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br from-${service.color}-600 to-${service.color}-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-3xl">{service.icon}</span>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-indigo-400 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-3">
                  {service.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3 text-gray-300">
                      <div className={`w-2 h-2 rounded-full bg-${service.color}-500 mt-2 shrink-0`}></div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-6 bg-black border-t border-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Pricing Plans
            </h2>
            <p className="text-xl text-gray-400">
              Choose the perfect package for your project
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, i) => (
              <div
                key={i}
                className={`p-8 rounded-2xl transition-all duration-300 ${
                  pkg.highlighted
                    ? "border-2 border-indigo-500 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 scale-105"
                    : "border border-gray-800 hover:border-indigo-500/50"
                }`}
              >
                {pkg.highlighted && (
                  <div className="mb-4">
                    <span className="px-3 py-1 rounded-full bg-indigo-500 text-white text-xs font-bold">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                
                <h3 className="text-2xl font-bold text-white mb-2">
                  {pkg.name}
                </h3>
                
                <div className="mb-4">
                  <span className="text-5xl font-black bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                    {pkg.price}
                  </span>
                  {pkg.price !== "Custom" && (
                    <span className="text-gray-500 ml-2">/ project</span>
                  )}
                </div>
                
                <p className="text-gray-400 mb-8">
                  {pkg.description}
                </p>

                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3 text-gray-300">
                      <svg className="w-5 h-5 text-indigo-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 rounded-lg font-bold transition-all duration-300 ${
                    pkg.highlighted
                      ? "bg-gradient-to-r from-indigo-600 to-indigo-700 text-white hover:shadow-2xl hover:shadow-indigo-500/50"
                      : "border border-gray-800 text-gray-300 hover:border-indigo-500/50 hover:text-white"
                  }`}
                >
                  {pkg.price === "Custom" ? "Contact Us" : "Get Started"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-6 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Why Choose Us
            </h2>
            <p className="text-xl text-gray-400">
              What sets us apart from the rest
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Cutting-Edge Technology",
                desc: "We use the latest tools and frameworks to ensure your project is future-proof and performant.",
                icon: "⚡"
              },
              {
                title: "Custom Solutions",
                desc: "Every project is unique. We tailor our approach to meet your specific needs and goals.",
                icon: "🎯"
              },
              {
                title: "Transparent Communication",
                desc: "Stay informed every step of the way with regular updates and open communication channels.",
                icon: "💬"
              },
              {
                title: "Ongoing Support",
                desc: "We don't disappear after launch. We provide continued support and maintenance for your peace of mind.",
                icon: "🛟"
              }
            ].map((reason, i) => (
              <div
                key={i}
                className="flex gap-6 p-6 border border-gray-800 rounded-xl hover:border-indigo-500/50 transition-all duration-300"
              >
                <div className="text-5xl shrink-0">{reason.icon}</div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">{reason.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{reason.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-black">
        <div className="max-w-4xl mx-auto text-center">
          <div className="p-12 border border-indigo-500/30 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 backdrop-blur-sm">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Let's discuss your project and how we can help you achieve your goals
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <a 
                href="/contact"
                className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-lg font-bold hover:shadow-2xl hover:shadow-indigo-500/50 transition-all duration-300 transform hover:scale-105"
              >
                Contact Us
              </a>
              <a 
                href="/projects"
                className="px-8 py-4 border-2 border-indigo-500/50 text-indigo-300 rounded-lg font-bold hover:bg-indigo-500/10 hover:border-indigo-400 transition-all duration-300"
              >
                View Portfolio
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}


