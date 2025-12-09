# Portfolio Website - Biodata Diri

Website portfolio modern dengan tema gelap yang estetik menggunakan React.js dan Vite.

## 🌟 Fitur

- ✨ Tema gelap modern dengan efek neon
- 🎨 Smooth animations dan transitions
- 📱 Fully responsive design
- ⚡ Performance optimized
- 🔥 Modern gradient effects
- 💫 Glass morphism effects

## 🚀 Tech Stack

- **React.js** 19.1.0 - UI Framework
- **Vite** 7.0.0 - Build Tool
- **CSS3** - Styling dengan advanced animations

## 📦 Install & Run

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

Website akan berjalan di `http://localhost:5173`

### Build for Production
```bash
npm run build
```

## 📁 Struktur Proyek

```
src/
├── components/          # Komponen-komponen React
│   ├── Navbar.jsx      # Navigation bar dengan sticky header
│   ├── Hero.jsx        # Hero section dengan animasi
│   ├── About.jsx       # About section
│   ├── Skills.jsx      # Skills section dengan cards
│   ├── Projects.jsx    # Projects section
│   ├── Contact.jsx     # Contact form
│   └── Footer.jsx      # Footer section
├── App.jsx             # Main app component
├── App.css             # Main stylesheet dengan dark theme
├── index.css           # Global styles & variables
└── main.jsx            # Entry point
```

## 🎨 Struktur Kode

### 1. **Komponen Terstruktur**
Setiap section dibuat sebagai komponen terpisah untuk:
- Memudahkan maintenance
- Reusable code
- Better organization

### 2. **CSS dengan BEM-like Naming**
```css
/* Block */
.navbar { }
.section-title { }

/* Element */
.nav-menu { }
.hero-buttons { }

/* Modifier */
.navbar.scrolled { }
.btn-primary { }
```

### 3. **React Patterns**
- **Functional Components** dengan hooks
- **Props** untuk data passing
- **Event handling** yang clean
- **Reusable logic** di custom hooks

### 4. **Modern CSS Features**
- CSS Variables untuk theming
- Grid & Flexbox untuk layout
- CSS Animations & Transitions
- Backdrop filters (glassmorphism)
- Gradient effects

## 🎯 Section Breakdown

### **Navbar Component**
- Sticky navigation
- Active section indicator
- Smooth scrolling
- Responsive menu

### **Hero Component**
- Animated gradient text
- CTA buttons
- Social links
- Profile card

### **About Component**
- Bio description
- Stats cards
- Hover effects

### **Skills Component**
- Grid layout
- Icon-based cards
- Hover animations

### **Projects Component**
- Project showcase
- Overlay effects
- Tech stack tags
- Link buttons

### **Contact Component**
- Contact info
- Contact form
- Validations

## 🌐 Deploy ke Hosting

### **Vercel (Recommended)**

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Atau connect di GitHub:
- Push code ke GitHub
- Import di Vercel
- Auto deploy

### **Netlify**

1. Install Netlify CLI:
```bash
npm i -g netlify-cli
```

2. Build & Deploy:
```bash
npm run build
netlify deploy --prod
```

### **GitHub Pages**

1. Install gh-pages:
```bash
npm install -g gh-pages
```

2. Update package.json:
```json
{
  "scripts": {
    "deploy": "gh-pages -d dist"
  }
}
```

3. Deploy:
```bash
npm run build
npm run deploy
```

## ⚙️ Konfigurasi

### Warna Tema (index.css)
```css
--bg-primary: #0a0a0a;      /* Background utama */
--primary-glow: #00d9ff;     /* Accent cyan */
--secondary-glow: #ff006e;   /* Accent pink */
--accent-purple: #a855f7;    /* Accent purple */
```

### Font & Spacing
- Font: Inter (system font)
- Layout max-width: 1400px
- Section padding: 8rem

## 📝 Customization

### Edit Informasi Personal
Edit di masing-masing komponen:
- `src/components/Hero.jsx` - Nama, title, description
- `src/components/About.jsx` - Bio dan stats
- `src/components/Skills.jsx` - Skill set
- `src/components/Projects.jsx` - Project data
- `src/components/Contact.jsx` - Contact info

### Edit Warna
Edit CSS variables di `src/index.css`:
```css
:root {
  --primary-glow: #00d9ff;  /* Ganti warna cyan */
  --secondary-glow: #ff006e; /* Ganti warna pink */
}
```

## 🎭 Animasi

Website ini menggunakan:
- **CSS Keyframes** untuk smooth animations
- **Hover effects** pada interactive elements
- **Gradient animations** untuk teks
- **Transform effects** untuk depth
- **Backdrop blur** untuk glassmorphism

## 📄 License

MIT License - Feel free to use for your portfolio!

## 🙏 Credits

Designed & Developed with ❤️ using React.js + Vite
