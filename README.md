# ✨ Thanos Snap Button

A stunning React component that recreates the iconic Thanos snap disintegration effect. Watch as your button dissolves into dust particles with smooth animations powered by Framer Motion.

![Next.js](https://img.shields.io/badge/Next.js-15.0-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-18.3-61dafb?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?style=flat-square&logo=typescript)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.0-ff0055?style=flat-square)

## 🎯 Features

- **🌪️ Realistic Disintegration Effect** - Button breaks into particles that fade away like dust
- **⚡ Performance Optimized** - Efficient particle generation with minimal lag
- **🎨 Customizable** - Pass custom styles and handle snap completion events
- **📱 Responsive** - Works seamlessly across all device sizes
- **🔧 TypeScript Support** - Full type safety out of the box
- **🎭 Smooth Animations** - Powered by Framer Motion for buttery-smooth effects

## 🚀 Demo

Click the button and watch it disintegrate into particles, just like Thanos's snap! Each particle:
- Has a unique color sampled from the button
- Moves with realistic physics
- Fades out gradually
- Rotates randomly for natural effect

## 🛠️ Tech Stack

- **[Next.js 15](https://nextjs.org/)** - React framework
- **[React 18](https://react.dev/)** - UI library
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety
- **[Framer Motion](https://www.framer.com/motion/)** - Animation library
- **[html2canvas](https://html2canvas.hertzen.com/)** - Canvas rendering
- **[Tailwind CSS](https://tailwindcss.com/)** - Styling

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/thanos-snap-button.git

# Navigate to project directory
cd thanos-snap-button

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

## 💻 Usage

```tsx
import ThanosButton from '@/components/ThanosButton';

export default function App() {
  return (
    <ThanosButton 
      className="px-6 py-3 bg-purple-600 text-white rounded-lg"
      onSnapComplete={() => console.log('Snapped!')}
    >
      Snap Me!
    </ThanosButton>
  );
}
```

### Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `children` | `React.ReactNode` | ✅ | Button content |
| `className` | `string` | ❌ | Custom CSS classes |
| `onSnapComplete` | `() => void` | ❌ | Callback after animation completes |

## 🎨 How It Works

1. **Capture** - Uses `html2canvas` to capture the button as an image
2. **Pixelate** - Breaks the image into small particles (12x12px)
3. **Analyze** - Samples the average color of each particle
4. **Animate** - Uses Framer Motion to animate particles with:
   - Random velocities
   - Fade out effect
   - Rotation
   - Staggered timing
5. **Cleanup** - Removes particles after animation completes

## ⚡ Performance Optimizations

- Reduced canvas scale for faster capture
- Larger particle size (fewer particles = better performance)
- Efficient color sampling (average RGB instead of full image data)
- `will-change` CSS property for GPU acceleration
- Staggered animations for smooth visual effect

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Inspired by the iconic Thanos snap from Marvel's Avengers
- Built with modern web technologies
- Animation techniques inspired by particle systems

## 📧 Contact

Have questions or suggestions? Feel free to open an issue!

---

Made with ❤️ and a snap of the fingers
