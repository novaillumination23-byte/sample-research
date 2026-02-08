import { useEffect, useState } from 'react';

export default function FloatingObject() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed top-1/4 right-[10%] z-20 pointer-events-none">
      <div className="relative w-32 h-32 md:w-48 md:h-48">
        <div
          className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/20 to-teal-500/20 blur-2xl"
          style={{
            animation: 'float 8s ease-in-out infinite',
          }}
        />
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            animation: 'rotate 20s linear infinite',
          }}
        >
          <div className="w-16 h-16 md:w-24 md:h-24 rounded-lg bg-gradient-to-br from-cyan-400 to-teal-500 shadow-lg shadow-cyan-500/50" />
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) scale(1);
          }
          50% {
            transform: translateY(-20px) scale(1.05);
          }
        }

        @keyframes rotate {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
