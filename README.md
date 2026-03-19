# Diary Design Studio - Portfolio Project

A beautifully crafted portfolio website featuring an immersive skeuomorphic "desk scene" design with interactive 3D animations. This project blends vintage stationery aesthetics with modern web technologies to create a unique and engaging user experience.

## 🎨 Key Features

- **Skeuomorphic Design**: Vintage textures and realistic materials inspired by classic stationery
- **Immersive Desk Scene**: Interactive 3D environment with multiple desk elements (lamp, books, coffee mug, plant, etc.)
- **Tactile Page Flip**: Smooth 130° page-flip animation system with depth and brightness effects
- **Custom Detailing**: Hand-stitched leather borders, metallic binder rings, and interactive bookmark tabs
- **Responsive UI**: Fully responsive design that works seamlessly across devices
- **Smooth Animations**: Framer Motion powered transitions and interactive elements

## 🛠 Tech Stack

- **Frontend Framework**: React.js
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Icons**: Lucide Icons
- **Build Tool**: Vite
- **Language**: TypeScript
- **Testing**: Vitest & Playwright

## 📦 Project Structure

```
src/
├── components/
│   ├── DeskScene.tsx          # Main 3D desk environment
│   ├── NavLink.tsx            # Navigation component
│   ├── desk/                  # Desk scene elements
│   │   ├── Bookshelf.tsx
│   │   ├── CoffeeMug.tsx
│   │   ├── DeskLamp.tsx
│   │   ├── OpenDiary.tsx
│   │   ├── Plant.tsx
│   │   └── Window.tsx
│   └── diary/                 # Portfolio pages
│       ├── DiaryView.tsx
│       └── pages/
│           ├── ProfilePage.tsx
│           ├── ProjectsPage.tsx
│           ├── SkillsPage.tsx
│           ├── EducationPage.tsx
│           ├── ExperiencePage.tsx
│           └── ContactPage.tsx
├── App.tsx
├── main.tsx
└── index.css
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd PORTFOLIO
```

2. Install dependencies
```bash
npm install
```

### Running the Project

**Development Server:**
```bash
npm run dev
```
The application will be available at `http://localhost:5173`

**Build for Production:**
```bash
npm run build
```

**Preview Production Build:**
```bash
npm run preview
```

### Testing

**Run Tests:**
```bash
npm run test
```

**Run E2E Tests:**
```bash
npm run test:e2e
```

**Lint Code:**
```bash
npm run lint
```

## 📄 Portfolio Pages

The portfolio includes the following sections accessible through the interactive diary:

- **Profile**: Introduction and personal information
- **Projects**: Showcase of completed projects with descriptions and technologies
- **Skills**: Technical skills and proficiencies
- **Education**: Educational background and certifications
- **Interests**: Personal interests and hobbies
- **Contact**: Contact information and social links

## 🎯 Design Philosophy

The design philosophy centers around creating a warm, inviting, and interactive experience that mimics the tactile feel of a physical diary. Each element has been carefully crafted to provide visual feedback and smooth interactions, making the portfolio a joy to explore.

## 📱 Responsive Design

The portfolio is fully responsive and optimized for:
- Desktop browsers
- Tablets
- Mobile devices

## 🔧 Configuration Files

- `vite.config.ts`: Vite configuration
- `tailwind.config.ts`: Tailwind CSS configuration
- `tsconfig.json`: TypeScript configuration
- `vitest.config.ts`: Vitest configuration
- `playwright.config.ts`: E2E testing configuration

## 📝 License

This project is open source and available under the MIT License.

## 👤 Author

**Divya Dharshini**
- GitHub: [@Divya22dharshini](https://github.com/Divya22dharshini)
- Portfolio: [Your Portfolio URL]

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to open an issue or submit a pull request.

## 📞 Get in Touch

For inquiries or collaborations, please feel free to reach out through the contact page or visit the GitHub repository.

---

**Happy Exploring!** 🎨✨



