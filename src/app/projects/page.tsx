"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Box, AdaptiveDpr } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useState, Suspense } from "react";

function RotatingBoxes() {
  return (
    <group>
      <Box args={[1, 1, 1]} position={[-2, 0, 0]} rotation={[0.5, 0.5, 0]}>
        <meshBasicMaterial color="#6366f1" />
      </Box>
      <Box args={[1, 1, 1]} position={[2, 0, 0]} rotation={[0.3, 0.8, 0]}>
        <meshBasicMaterial color="#a855f7" />
      </Box>
      <Box args={[0.8, 0.8, 0.8]} position={[0, 1.5, 0]} rotation={[0.7, 0.2, 0.5]}>
        <meshBasicMaterial color="#ec4899" />
      </Box>
    </group>
  );
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "3D Product Visualizer",
      category: "3D",
      description: "Interactive 3D product showcase with real-time lighting and animations",
      image: "🎮",
      tech: ["Three.js", "React", "WebGL"],
      color: "indigo"
    },
    {
      id: 2,
      title: "Immersive Portfolio",
      category: "Web",
      description: "Personal portfolio with stunning 3D effects and smooth transitions",
      image: "🌐",
      tech: ["Next.js", "R3F", "GSAP"],
      color: "purple"
    },
    {
      id: 3,
      title: "AR Experience App",
      category: "AR/VR",
      description: "Augmented reality web application for virtual try-ons",
      image: "🥽",
      tech: ["AR.js", "Three.js", "WebXR"],
      color: "pink"
    },
    {
      id: 4,
      title: "E-commerce Platform",
      category: "Web",
      description: "Modern online store with 3D product previews",
      image: "🛒",
      tech: ["Next.js", "Stripe", "Three.js"],
      color: "indigo"
    },
    {
      id: 5,
      title: "Interactive Dashboard",
      category: "3D",
      description: "Data visualization dashboard with 3D charts and graphs",
      image: "📊",
      tech: ["React", "D3.js", "Three.js"],
      color: "purple"
    },
    {
      id: 6,
      title: "Virtual Showroom",
      category: "AR/VR",
      description: "Virtual reality showroom for real estate",
      image: "🏢",
      tech: ["A-Frame", "Three.js", "WebVR"],
      color: "pink"
    }
  ];

  const categories = ["all", "3D", "Web", "AR/VR"];

  const filteredProjects = filter === "all" 
    ? projects 
    : projects.filter(p => p.category === filter);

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
              <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.3} enableDamping dampingFactor={0.05} />
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} intensity={1} />
              <RotatingBoxes />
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
              ✨ Our Work
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 text-white">
            Featured <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Projects</span>
          </h1>
          <p className="text-xl text-gray-300">
            Explore our portfolio of cutting-edge 3D web experiences
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 px-6 bg-black border-b border-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="flex gap-4 justify-center flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  filter === cat
                    ? "bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-500/50"
                    : "border border-gray-800 text-gray-400 hover:border-indigo-500/50 hover:text-white"
                }`}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 px-6 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group relative border border-gray-800 rounded-xl overflow-hidden hover:border-indigo-500/50 transition-all duration-300"
              >
                {/* Project Image/Icon */}
                <div className={`h-48 bg-gradient-to-br from-${project.color}-600/20 to-${project.color}-900/20 flex items-center justify-center border-b border-gray-800 group-hover:scale-105 transition-transform duration-300`}>
                  <span className="text-7xl">{project.image}</span>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <div className="mb-3">
                    <span className={`px-3 py-1 rounded-full bg-${project.color}-500/10 text-${project.color}-400 text-xs font-semibold border border-${project.color}-500/30`}>
                      {project.category}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs font-medium text-gray-400 bg-gray-900 rounded-full border border-gray-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <button className="flex-1 px-4 py-2 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-lg font-semibold text-sm hover:shadow-lg hover:shadow-indigo-500/50 transition-all duration-300">
                      View Project
                    </button>
                    <button className="px-4 py-2 border border-gray-800 text-gray-400 rounded-lg font-semibold text-sm hover:border-indigo-500/50 hover:text-white transition-all duration-300">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-6 bg-black border-t border-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Our Process
            </h2>
            <p className="text-xl text-gray-400">
              How we bring your ideas to life
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery", desc: "Understanding your vision and requirements", icon: "🔍" },
              { step: "02", title: "Design", desc: "Creating stunning visuals and prototypes", icon: "🎨" },
              { step: "03", title: "Development", desc: "Building with cutting-edge technology", icon: "⚙️" },
              { step: "04", title: "Launch", desc: "Deploying and optimizing for success", icon: "🚀" }
            ].map((phase, i) => (
              <div key={i} className="relative">
                <div className="p-6 border border-gray-800 rounded-xl hover:border-indigo-500/50 transition-all duration-300 group">
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {phase.icon}
                  </div>
                  <div className="text-4xl font-black text-indigo-500/30 mb-2">
                    {phase.step}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {phase.title}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {phase.desc}
                  </p>
                </div>
                
                {/* Connector Line (except for last item) */}
                {i < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-indigo-500/50 to-transparent"></div>
                )}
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
              Have a Project in Mind?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Let's discuss how we can bring your vision to life
            </p>
            <a 
              href="/contact"
              className="inline-block px-8 py-4 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-lg font-bold hover:shadow-2xl hover:shadow-indigo-500/50 transition-all duration-300 transform hover:scale-105"
            >
              Start a Project
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}


