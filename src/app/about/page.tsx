"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sphere, AdaptiveDpr } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { Suspense } from "react";

function FloatingSpheres() {
  return (
    <group>
      <Sphere args={[0.5, 12, 12]} position={[-2, 0, 0]}>
        <meshBasicMaterial color="#6366f1" />
      </Sphere>
      <Sphere args={[0.7, 12, 12]} position={[2, 1, -1]}>
        <meshBasicMaterial color="#a855f7" />
      </Sphere>
      <Sphere args={[0.4, 12, 12]} position={[0, -1, 1]}>
        <meshBasicMaterial color="#ec4899" />
      </Sphere>
    </group>
  );
}

export default function AboutPage() {
  return (
    <div className="w-full bg-black min-h-screen" style={{ width: '100%', minHeight: '100vh', backgroundColor: '#000000', margin: 0, padding: 0 }}>
      <Header />

      {/* Hero Section with 3D */}
      <section className="relative w-full h-[60vh] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Canvas 
            camera={{ fov: 50, position: [0, 0, 5] }}
            dpr={[0.5, 1]}
            gl={{ antialias: false, powerPreference: "high-performance" }}
          >
            <Suspense fallback={null}>
              <AdaptiveDpr pixelated />
              <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} enableDamping dampingFactor={0.05} />
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} intensity={1} />
              <FloatingSpheres />
              <EffectComposer multisampling={0}>
                <Bloom intensity={1.2} luminanceThreshold={0.2} luminanceSmoothing={0.9} levels={3} />
              </EffectComposer>
            </Suspense>
          </Canvas>
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black pointer-events-none"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-black mb-6 text-white">
            About <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Us</span>
          </h1>
          <p className="text-xl text-gray-300">
            Pushing the boundaries of web development with 3D experiences
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-6 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block mb-6">
                <span className="px-4 py-2 rounded-full border border-indigo-500/50 bg-indigo-500/10 text-indigo-300 text-sm font-semibold">
                  Our Story
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                Creating Immersive Digital Experiences
              </h2>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                We're a team of passionate developers and designers who believe that the future of web development 
                lies in creating immersive, interactive experiences that captivate and engage users.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                By combining cutting-edge technologies like Three.js, React, and Next.js, we craft websites 
                that not only look stunning but also provide seamless performance and unforgettable user experiences.
              </p>
            </div>
            <div className="relative">
              <div className="p-8 border border-indigo-500/30 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 backdrop-blur-sm">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-indigo-600 flex items-center justify-center shrink-0">
                      <span className="text-2xl">🚀</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">Innovation First</h3>
                      <p className="text-gray-400">Constantly exploring new technologies and techniques</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-purple-600 flex items-center justify-center shrink-0">
                      <span className="text-2xl">💎</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">Quality Focused</h3>
                      <p className="text-gray-400">Every detail matters in creating perfect experiences</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-pink-600 flex items-center justify-center shrink-0">
                      <span className="text-2xl">🎨</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">Design Excellence</h3>
                      <p className="text-gray-400">Beautiful aesthetics meet functional design</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Tech Section */}
      <section className="py-20 px-6 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Our Tech Stack
            </h2>
            <p className="text-xl text-gray-400">
              Leveraging the best tools to build exceptional experiences
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                category: "Frontend",
                techs: ["React & Next.js", "Three.js & R3F", "TailwindCSS", "TypeScript"],
                color: "indigo"
              },
              {
                category: "3D & Graphics",
                techs: ["Three.js", "React Three Fiber", "GSAP Animations", "Post Processing"],
                color: "purple"
              },
              {
                category: "Development",
                techs: ["Git & GitHub", "Modern ES6+", "Performance Optimization", "Responsive Design"],
                color: "pink"
              }
            ].map((stack, i) => (
              <div 
                key={i} 
                className="p-8 border border-gray-800 rounded-xl hover:border-indigo-500/50 transition-all duration-300 group"
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br from-${stack.color}-600 to-${stack.color}-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-3xl">
                    {i === 0 ? "⚛️" : i === 1 ? "🎮" : "🔧"}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-6">{stack.category}</h3>
                <ul className="space-y-3">
                  {stack.techs.map((tech, j) => (
                    <li key={j} className="flex items-center gap-3 text-gray-300">
                      <div className={`w-2 h-2 rounded-full bg-${stack.color}-500`}></div>
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: "100+", label: "Projects Completed" },
              { number: "50+", label: "Happy Clients" },
              { number: "5+", label: "Years Experience" },
              { number: "99%", label: "Client Satisfaction" }
            ].map((stat, i) => (
              <div key={i} className="text-center p-8 border border-gray-800 rounded-xl hover:border-indigo-500/50 transition-all duration-300">
                <div className="text-5xl font-black bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-3">
                  {stat.number}
                </div>
                <div className="text-gray-400 font-medium">{stat.label}</div>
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
              Ready to Work Together?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Let's create something amazing that stands out from the crowd
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <a 
                href="/contact"
                className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-lg font-bold hover:shadow-2xl hover:shadow-indigo-500/50 transition-all duration-300 transform hover:scale-105"
              >
                Get In Touch
              </a>
              <a 
                href="/projects"
                className="px-8 py-4 border-2 border-indigo-500/50 text-indigo-300 rounded-lg font-bold hover:bg-indigo-500/10 hover:border-indigo-400 transition-all duration-300"
              >
                View Our Work
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}


