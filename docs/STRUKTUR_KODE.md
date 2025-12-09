# 📚 Dokumentasi Struktur Kode Portfolio

## 🎯 Overview

Website portfolio ini menggunakan **React.js** dengan **Vite** sebagai build tool. Kode terorganisir dengan baik menggunakan **Component-Based Architecture**.

---

## 📁 Struktur Folder

```
Biodata_diri/
│
├── public/                    # Static files
│   └── vite.svg
│
├── src/
│   ├── components/            # 🎨 Komponen React
│   │   ├── Navbar.jsx        # Navigation bar
│   │   ├── Hero.jsx          # Hero section
│   │   ├── About.jsx         # About section
│   │   ├── Skills.jsx        # Skills section
│   │   ├── Projects.jsx      # Projects section
│   │   ├── Contact.jsx       # Contact section
│   │   └── Footer.jsx        # Footer
│   │
│   ├── assets/               # Images, icons
│   │   └── react.svg
│   │
│   ├── App.jsx               # 📱 Main App Component
│   ├── App.css               # 🎨 Main Stylesheet
│   ├── index.css             # 🌐 Global Styles
│   └── main.jsx              # ⚡ Entry Point
│
├── docs/
│   └── STRUKTUR_KODE.md      # 📖 This file
│
├── package.json              # 📦 Dependencies
├── vite.config.js            # ⚙️ Vite Config
├── vercel.json               # 🚀 Vercel Deploy Config
├── netlify.toml              # 🌐 Netlify Deploy Config
└── README.md                 # 📝 Project Documentation
```

---

## 🧩 Arsitektur Komponen

### **1. Component-Based Architecture**

Setiap section dibuat sebagai komponen terpisah untuk:
- ✅ **Separation of Concerns** - setiap komponen punya tanggung jawab sendiri
- ✅ **Reusability** - komponen bisa digunakan ulang
- ✅ **Maintainability** - mudah di-maintain dan update
- ✅ **Scalability** - mudah menambah fitur baru

---

### **2. Flow Data (Data Flow)**

```
App.jsx (Main Component)
│
├── State Management
│   ├── activeSection (state)
│   └── scrollToSection (function)
│
├── Props Passing
│   └── scrollToSection → Navbar, Hero
│
└── Components
    ├── Navbar (scrollToSection, activeSection)
    ├── Hero (scrollToSection)
    ├── About
    ├── Skills
    ├── Projects
    ├── Contact
    └── Footer
```

---

## 📝 Penjelasan Komponen

### **🚀 App.jsx - Main Component**

**Fungsi:**
- Root component yang mengatur seluruh aplikasi
- Mengelola state untuk active section
- Mengirim props ke child components

**Code Structure:**
```jsx
function App() {
  // State untuk track section aktif
  const [activeSection, setActiveSection] = useState('home')
  
  // Effect untuk detect scroll
  useEffect(() => {
    // Detect active section
  }, [])
  
  // Function untuk smooth scroll
  const scrollToSection = (id) => {
    // Smooth scroll logic
  }
  
  // Render semua komponen
  return (
    <div className="App">
      <Navbar ... />
      <Hero ... />
      {/* Other components */}
    </div>
  )
}
```

---

### **🧭 Navbar.jsx - Navigation**

**Props:**
- `scrollToSection` - function untuk navigasi
- `activeSection` - string untuk highlight active menu

**Features:**
- Sticky header dengan backdrop blur
- Active section indicator
- Smooth scroll navigation
- Responsive design

**Code Pattern:**
```jsx
const Navbar = ({ scrollToSection, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false)
  
  // Handle scroll effect
  useEffect(() => {
    // Add scroll listener
  }, [])
  
  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      {/* Navigation items */}
    </nav>
  )
}
```

---

### **⭐ Hero.jsx - Hero Section**

**Props:**
- `scrollToSection` - function untuk scroll ke section lain

**Content:**
- Greeting text
- Nama (gradient text)
- Title (typing effect)
- Description
- CTA buttons
- Social links
- Profile image

**Code Pattern:**
```jsx
const Hero = ({ scrollToSection }) => {
  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          {/* Content */}
        </div>
        <div className="hero-image">
          {/* Image */}
        </div>
      </div>
    </section>
  )
}
```

---

### **👤 About.jsx - About Section**

**Data Structure:**
```jsx
const stats = [
  { number: '50+', label: 'Projects Completed' },
  // ... more stats
]
```

**Rendering:**
- Map over stats array
- Generate stat cards dynamically

---

### **💼 Skills.jsx - Skills Section**

**Data Structure:**
```jsx
const skills = [
  {
    icon: '⚛️',
    title: 'React.js',
    description: '...'
  },
  // ... more skills
]
```

**Features:**
- Grid layout (auto-fit)
- Hover effects
- Icon animation

---

### **🚀 Projects.jsx - Projects Section**

**Data Structure:**
```jsx
const projects = [
  {
    title: '...',
    description: '...',
    technologies: ['...', '...']
  }
]
```

**Features:**
- Project cards
- Overlay on hover
- Live & Code links
- Tech stack tags

---

### **📞 Contact.jsx - Contact Section**

**Features:**
- Contact info cards
- Contact form
- Form validation
- Submit handler

---

## 🎨 Styling Architecture

### **1. CSS Variables (index.css)**

```css
:root {
  /* Colors */
  --bg-primary: #0a0a0a;
  --primary-glow: #00d9ff;
  --text-primary: #e5e7eb;
  
  /* Spacing */
  /* Transitions */
  /* Shadows */
}
```

**Keuntungan:**
- Centralized theming
- Easy to customize
- Consistent design
- Dark/light mode ready

---

### **2. BEM-like Naming**

```css
/* Block */
.navbar { }

/* Element */
.nav-menu { }
.hero-content { }

/* Modifier */
.navbar.scrolled { }
.btn-primary { }
```

**Format:**
- `.component` - Block
- `.component-element` - Element
- `.component--modifier` - Modifier

---

### **3. Component-Scoped CSS**

```css
/* App.css */
.navbar { }
.hero { }
.skills { }
```

**Tidak menggunakan CSS Modules** - Semua CSS di `App.css` untuk kemudahan customization.

---

## 🔄 State Management

### **Local State dengan useState**

```jsx
const [activeSection, setActiveSection] = useState('home')
const [isScrolled, setIsScrolled] = useState(false)
```

**Tidak menggunakan external state management** karena:
- Simple data flow
- Few components
- No complex state

---

## 🎭 Animation & Effects

### **CSS Animations (index.css)**

```css
@keyframes gradient-shift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

@keyframes glow-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
```

**Animations:**
- ✅ Gradient shift
- ✅ Glow pulse
- ✅ Float effect
- ✅ Fade in/out

---

### **Hover Effects (App.css)**

```css
.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 40px rgba(0, 217, 255, 0.5);
}
```

---

## 📊 Responsive Design

### **Breakpoints**

```css
/* Desktop: 1024px+ */
/* Tablet: 768px - 1023px */
/* Mobile: < 768px */
```

**Strategy:**
- Mobile-first approach
- Flexible grid layout
- Responsive images
- Touch-friendly buttons

---

## 🚀 Performance Optimizations

### **1. Code Splitting (Auto by Vite)**
- Automatic code splitting
- Lazy loading

### **2. CSS Optimizations**
- Minimal animations
- GPU-accelerated transforms
- Will-change properties

### **3. Image Optimization**
- SVG for icons
- Lazy loading ready

---

## 🔧 Customization Guide

### **Edit Konten**

1. **Hero Section** - Edit `src/components/Hero.jsx`
2. **About** - Edit `src/components/About.jsx`
3. **Skills** - Edit array di `src/components/Skills.jsx`
4. **Projects** - Edit array di `src/components/Projects.jsx`
5. **Contact** - Edit `src/components/Contact.jsx`

### **Edit Warna**

Edit CSS variables di `src/index.css`:
```css
:root {
  --primary-glow: #00d9ff;  /* Ganti warna cyan */
  --secondary-glow: #ff006e; /* Ganti warna pink */
}
```

### **Edit Style**

Edit `src/App.css` sesuai kebutuhan.

---

## 📋 Best Practices

### **1. Component Structure**
```jsx
// ✅ Good
const Component = ({ prop }) => {
  return (
    <div>
      {/* Content */}
    </div>
  )
}

// ❌ Bad
const Component = ({ prop }) => <div></div>
```

### **2. Props Naming**
- Use descriptive names
- Consistent naming convention
- Document props

### **3. CSS Organization**
- Group related styles
- Use comments for sections
- BEM-like naming

---

## 🎓 Kesimpulan

Website ini menggunakan:
- ✅ **Component-based architecture**
- ✅ **Props for data flow**
- ✅ **CSS variables for theming**
- ✅ **Modern React patterns**
- ✅ **Clean code structure**
- ✅ **Responsive design**
- ✅ **Performance optimized**

**Pattern yang digunakan:**
- Functional Components
- Hooks (useState, useEffect)
- Props drilling (simple state)
- CSS Modules (scoped CSS)
- Modern ES6+ syntax

---

## 🚀 Next Steps

1. Customize content sesuai kebutuhan
2. Edit warna di CSS variables
3. Add more projects/skills
4. Deploy ke Vercel/Netlify
5. Add analytics
6. Optimize images

---

**Happy Coding! 🎉**

