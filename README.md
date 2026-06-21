# 🪐 Tejashwini Reddy — Premium Immersive 3D Portfolio

An advanced, interactive developer and artist portfolio built with cutting-edge web technologies. Featuring rich 3D graphics, dynamic animations, modern glassmorphic design, and smooth, immersive user experiences.

Designed and developed by **Tejashwini Reddy**.

---

## ✨ Design Philosophy & Aesthetics

This portfolio is crafted to deliver a **wow factor** at first glance. It moves away from generic, plain color schemes in favor of a curated, cohesive dark/neon theme utilizing custom HSL design tokens, liquid-smooth animations, and interactive elements that make the interface feel alive:

- **Glassmorphism**: Sleek frosted-glass components with custom lighting, backdrops, and borders.
- **Dynamic Interaction**: Hover transitions, micro-animations, and fluid custom cursors.
- **Responsive Layout**: Designed for an optimal visual experience across all screen sizes.

---

## 🚀 Key Features

### 🔒 1. Identity Gate
An immersive entrance experience that sets a premium tone. Users interact with a verification portal to unlock and transition into the portfolio, complete with high-tech warp-out animations.

### 🌌 2. Solar System Tech Stack (Arsenal)
A beautiful, interactive planet/orbit visualization representing the core technologies. Instead of a flat list, skills orbit a central glowing sun (Tejashwini) at varying speeds, creating a dynamic, spatial showcase.

### 🚲 3. 3D Journey Experience (Timeline)
A fully interactive 3D scrolling environment built with **Three.js** and **React Three Fiber**. Users navigate through key chapters of Tejashwini's professional and academic journey while a custom 3D model guides them through smooth, scroll-linked camera animations.

### 🎨 4. Art Portfolio & Card Swap
A creative showcase highlighting digital and physical art. Features custom interactive swappable cards powered by physics-based gesture animations, allowing users to swipe through work.

### 📬 5. Dual-Mode Contact & CRM Integration
A fully responsive collaboration section featuring standard contact options and a sleek overlay contact modal. Submissions automatically target a local CRM service with an automated failover/fallback to **Web3Forms**.

---

## 🛠️ Technology Stack

- **Framework**: React 18 with Vite
- **3D Engine**: Three.js, `@react-three/fiber`, `@react-three/drei`
- **Animation**: Framer Motion & GSAP
- **Icons**: `react-icons`
- **Styling**: Modern Vanilla CSS (using variables, flex/grid layouts, keyframe animations, and custom media queries)
- **Forms**: `@web3forms/react`

---

## 📂 Project Structure

```
portfolio/
├── public/                 # Static public assets (3D models, textures)
├── src/
│   ├── Journey/            # 3D Journey Timeline components
│   │   ├── Bike.jsx         # Custom 3D Bike model and geometry
│   │   ├── Journey.css      # 3D canvas overlay and scroll timeline styling
│   │   ├── Journey.jsx      # Main Three.js R3F Canvas and scroll trigger setup
│   │   └── SceneSection.jsx # Section wrapper for 3D content
│   ├── App.css             # Main wrapper and gate transitions
│   ├── App.jsx              # Application entry, custom loading, and Identity Gate logic
│   ├── ArtPortfolio.css    # Gallery and card layout styling
│   ├── ArtPortfolio.jsx     # Interactive portfolio grid
│   ├── BlurText.jsx         # Reusable Framer Motion character reveal animation
│   ├── CardSwap.jsx         # Swipeable/swappable custom card stack component
│   ├── Home.css            # Styling for Home dashboard, Solar Tech Stack, and Contact
│   ├── Home.jsx             # Main dashboard, orbits, and contact form/CRM integration
│   ├── IdentityGate.css    # Entrance portal styling
│   ├── IdentityGate.jsx     # Verification screen component
│   ├── TextCursor.jsx       # Fluid interactive custom text cursor
│   ├── index.jsx            # React application mount
│   └── index.css            # Core design system, variables, and global resets
├── index.html               # Entry HTML template with SEO meta tags & dynamic TR logo
├── package.json             # Build configuration and project dependencies
├── vite.config.js           # Vite development and build settings
└── README.md                # Project documentation
```

---

## 📦 Local Development

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v16+ recommended) installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/tejashwini666/FUTURE_FS_01.git
   ```

2. **Navigate to the directory:**
   ```bash
   cd FUTURE_FS_01
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open the app:**
   Navigate to `http://localhost:5173` in your web browser.

---

## 🚀 Building for Production

To create an optimized, minified production build:

```bash
npm run build
```

This compiles the static assets into the `dist/` directory, ready to be hosted on Vercel, Netlify, GitHub Pages, or any web server.

---

## 📄 License & Credits

Designed, developed, and maintained by **Tejashwini Reddy**. All rights reserved.
