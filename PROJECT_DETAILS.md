# 3D Portfolio Website

A modern, immersive portfolio website built with Next.js 16, React Three Fiber, and TailwindCSS v4. Features stunning 3D graphics, smooth animations, and responsive design.

## ✨ Features

- 🎮 **Interactive 3D Graphics** - Powered by Three.js and React Three Fiber
- 🌈 **Post-Processing Effects** - Beautiful bloom and tone mapping effects
- 📱 **Fully Responsive** - Works seamlessly on all devices
- ⚡ **High Performance** - Optimized rendering and asset loading
- 🎨 **Modern Design** - Dark theme with indigo/purple accents
- 🚀 **Fast Navigation** - Built with Next.js App Router

## 📁 Project Structure

```
next-three-portfolio/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Home page with 3D hero
│   │   ├── about/page.tsx        # About page
│   │   ├── projects/page.tsx     # Projects/Portfolio showcase
│   │   ├── services/page.tsx     # Services and pricing
│   │   ├── contact/page.tsx      # Contact form and info
│   │   ├── layout.tsx            # Root layout
│   │   └── globals.css           # Global styles
│   └── components/
│       ├── Header.tsx            # Navigation header
│       ├── Footer.tsx            # Footer component
│       └── Scene.jsx             # 3D scene component
├── public/
│   └── image.png                 # Texture for 3D cylinder
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd next-three-portfolio
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Pages

### Home (`/`)
- Immersive 3D hero section with rotating cylinder
- Features section highlighting key capabilities
- About section with project overview
- Services showcase
- Call-to-action section
- Full-page footer

### About (`/about`)
- 3D floating spheres animation
- Company story and mission
- Tech stack showcase
- Statistics and achievements
- Team values and principles

### Projects (`/projects`)
- Interactive project gallery with filtering
- 3D rotating boxes header
- Project categories (3D, Web, AR/VR)
- Detailed project cards with tech stacks
- Development process timeline

### Services (`/services`)
- Comprehensive service listings
- Pricing packages (Starter, Professional, Enterprise)
- Service details with feature breakdowns
- 3D torus and torusknot animations
- Why choose us section

### Contact (`/contact`)
- Working contact form with validation
- Animated distorted sphere background
- Contact information cards
- Business hours
- Social media links
- FAQ section

## 🛠️ Technologies Used

- **Framework**: Next.js 16 (App Router)
- **React**: 19.2.1
- **3D Graphics**: 
  - Three.js ^0.182.0
  - React Three Fiber ^9.4.2
  - React Three Drei ^10.7.7
  - React Three Postprocessing ^3.0.4
- **Styling**: TailwindCSS v4
- **Animation**: GSAP ^3.14.1
- **Language**: TypeScript

## 🎯 Key Features Explained

### 3D Rendering
- Uses React Three Fiber for declarative 3D scenes
- Orbit controls for interactive camera movement
- Multiple light sources for realistic lighting
- Post-processing with bloom and tone mapping effects

### Responsive Design
- Mobile-first approach
- Hamburger menu for mobile devices
- Flexible grid layouts
- Touch-friendly interactions

### Performance Optimizations
- Code splitting with Next.js
- Lazy loading for 3D components
- Optimized texture loading
- Efficient render loops

## 🎨 Customization

### Colors
The theme uses indigo, purple, and pink as accent colors. To customize:
- Update color classes in components (e.g., `indigo-600`, `purple-500`)
- Modify gradients in `bg-linear-to-*` classes

### 3D Objects
- Edit `src/components/Scene.jsx` for the main 3D scene
- Each page has its own 3D components that can be customized
- Adjust lighting, materials, and geometries as needed

### Content
- Update text content directly in page components
- Modify arrays for features, services, projects, etc.
- Change images by replacing files in `/public` directory

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Contact

For questions or support, please visit the contact page or reach out through the provided channels.

---

Built with ❤️ using Next.js and Three.js
