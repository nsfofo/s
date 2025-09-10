import { useEffect, useState } from 'react';

interface Heart {
  id: number;
  left: string;
  delay: string;
  duration: string;
  size: string;
  opacity: string;
}

export const FallingHearts = () => {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    const heartCount = 15; // Mais corações
    const newHearts: Heart[] = [];
    
    for (let i = 0; i < heartCount; i++) {
      newHearts.push({
        id: i,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 5}s`,
        duration: `${4 + Math.random() * 3}s`,
        size: `${1 + Math.random() * 0.8}rem`,
        opacity: `${0.6 + Math.random() * 0.4}` // Mais visíveis
      });
    }
    
    setHearts(newHearts);

    // Regenerar corações a cada 8 segundos para efeito contínuo
    const interval = setInterval(() => {
      const moreHearts: Heart[] = [];
      for (let i = 0; i < 5; i++) {
        moreHearts.push({
          id: Date.now() + i,
          left: `${Math.random() * 100}%`,
          delay: "0s",
          duration: `${4 + Math.random() * 2}s`,
          size: `${1 + Math.random() * 0.6}rem`,
          opacity: `${0.7 + Math.random() * 0.3}`
        });
      }
      setHearts(prev => [...prev.slice(-10), ...moreHearts]); // Manter só os últimos corações
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute animate-falling-heart text-pink-glow"
          style={{
            left: heart.left,
            animationDelay: heart.delay,
            animationDuration: heart.duration,
            fontSize: heart.size,
            opacity: heart.opacity,
          }}
        >
          ♥
        </div>
      ))}
    </div>
  );
};