import Hero from './components/Hero';
import ScrollExpandImage from './components/ScrollExpandImage';
import StorySection from './components/StorySection';
import FloatingObject from './components/FloatingObject';

const storyContent = [
  {
    title: 'Vision',
    description: 'We transform abstract ideas into tangible digital realities. Every pixel, every interaction, every moment is crafted with intention.',
  },
  {
    title: 'Craft',
    description: 'Our work is defined by meticulous attention to detail and a relentless pursuit of perfection. We don\'t just build websites — we create experiences.',
  },
  {
    title: 'Innovation',
    description: 'Pushing boundaries is in our DNA. We blend cutting-edge technology with timeless design principles to create something truly extraordinary.',
  },
  {
    title: 'Impact',
    description: 'Great design doesn\'t just look beautiful — it drives results. We create digital experiences that captivate audiences and elevate brands.',
  },
];

function App() {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      <Hero />

      <ScrollExpandImage imageSrc="/chatgpt_image_jan_25,_2026_at_06_54_15_pm.png">
        <FloatingObject />
        <div className="relative">
          {storyContent.map((content, index) => (
            <StorySection
              key={index}
              title={content.title}
              description={content.description}
              index={index}
            />
          ))}
        </div>
      </ScrollExpandImage>

      <footer className="relative z-10 py-20 px-6 text-center border-t border-cyan-900/30">
        <div className="max-w-4xl mx-auto space-y-6">
          <h3 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
            Flux Studio
          </h3>
          <p className="text-gray-400">
            © 2026 Flux Studio. Crafting the future, one pixel at a time.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
