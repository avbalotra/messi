import React, { useState } from "react";
import { trophies } from "../data/achievements";

export function TrophyMuseum() {
  const [tilt, setTilt] = useState({});

  const handleMouseMove = (e, index) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;

    setTilt(prev => ({
      ...prev,
      [index]: { rotateX, rotateY }
    }));
  };

  const handleMouseLeave = (index) => {
    setTilt(prev => ({
      ...prev,
      [index]: { rotateX: 0, rotateY: 0 }
    }));
  };

  return (
    <section id="trophies" className="relative py-24 md:py-36 px-margin-desktop bg-[#050505] overflow-hidden border-t border-white/5 z-10">
      <div className="w-full max-w-7xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="mb-stack-md text-center md:text-left">
          <span className="font-label-caps text-xs text-secondary tracking-[0.3em] block mb-4">THE IMMORTAL COLLECTION</span>
          <h1 className="typography-display text-5xl md:text-6xl text-on-surface mb-6 uppercase">Trophy Museum</h1>
          <p className="font-body-sans text-sm md:text-base text-on-surface/60 max-w-2xl leading-relaxed">
            An archival exhibition of the silverware that defined a legacy. From the streets of Rosario to the global pinnacle in Qatar.
          </p>
        </div>

        {/* Trophy Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {trophies.map((trophy, index) => {
            const cardTilt = tilt[index] || { rotateX: 0, rotateY: 0 };
            return (
              <div 
                key={trophy.id}
                onMouseMove={(e) => handleMouseMove(e, index)}
                onMouseLeave={() => handleMouseLeave(index)}
                className="perspective-container"
              >
                <div 
                  data-cursor="inspect"
                  data-cursor-text="INSPECT"
                  className="glass-card shine-effect p-12 flex flex-col items-center text-center h-[600px] justify-between relative gold-glow group"
                  style={{
                    transform: `rotateX(${cardTilt.rotateX}deg) rotateY(${cardTilt.rotateY}deg)`,
                    transformStyle: "preserve-3d"
                  }}
                >
                  <div className="absolute top-8 left-8">
                    <span className="font-label-caps text-[10px] text-secondary border border-secondary/30 px-3 py-1 rounded-full">
                      {trophy.category}
                    </span>
                  </div>

                  <div className="w-full flex justify-center items-center h-2/3" style={{ transform: "translateZ(30px)" }}>
                    <div className="relative transition-transform duration-700 group-hover:scale-110 trophy-shadow">
                      <img 
                        className={`${trophy.id === 'ballon-dor' ? 'h-64' : trophy.id === 'ucl' ? 'h-72' : 'h-80'} object-contain`}
                        src={trophy.id === 'world-cup' ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRnJK_zC4yNyEqhvhqVIQkpy11gN-Ue2y9h5CR9DdfHGSosaiwX5YZQNUSftyk6TihtKa_IP4nKJ1qC-q6n7v5AiaVty1_KoraGygLR94apHQVQtga2S4vZ5kRTgaHy758DfRPXf-eo8JMXWVqGj2bpFjiKWLlEsUUH9X50MIzohRgnYSlSp5GwpuBHRd6DRzP1gLmUjHqUC15cZ3QgnA2bBBpoMLMV9_YSwBI8RMJK3CZ1roPY904JvaxQLQpmO6HiGo6_XB-qk4P' : 
                             trophy.id === 'ballon-dor' ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJqBIX7r4g9JxlPWIRZMxTrsBYvUWKFBJTcwePPU-Bh4Wu7ZOl9LjsD6RJh3gsxryYXA1OZ58R0bKxzKH74-MzL-DIJ6eSIXuhm-Mh-aFiyZs-l-4p0baQIPCqSOUwHWrRmkdxxOk12atn6ItivTSJngWde76SdwodQBmpjQHhT937BaJEobVJTq8o4PZnJj56Fh0X2y2zwtjudtGqH3Lu-Kw5UxtSFwCFqV5wxJRsfdCMYqghUZMzQCwt5nA9EYtRintjnBTSdDf9' :
                             'https://lh3.googleusercontent.com/aida-public/AB6AXuAHZQjurCcJYY7Nbm6ltt3HIDYK-j3SsPA1y_YqtgKi94YkfCuoBcTkGSMeG7pv2z50Wn6bliTbnb_zsg7nj-OvsrzEiqpiA0DOv9pKETKlEeRIc6qAaROL67L60J--jmACUjI6jkJEAmb6dvLo2QlXhObWE6XOcHmDfoK9FvTd5OlixG4GjC6eH3bNhN8c5dbeFW9wKkJfSJfnLwUGU6vyB2-H09IwuSydxAftuUi2Eh9LLayuGR_0CvjS5pKSze1dEuHVQfQ9ggaf'}
                        alt={trophy.title} 
                      />
                    </div>
                  </div>

                  <div style={{ transform: "translateZ(20px)" }}>
                    <h3 className="font-display-serif text-2xl text-secondary-fixed-dim mb-2">{trophy.title}</h3>
                    <p className="font-body-sans text-xs text-on-surface/50 mb-4">{trophy.subtitle}</p>
                    <div className="w-12 h-[1px] bg-secondary/30 mx-auto mb-4"></div>
                    <p className="font-label-caps text-[10px] text-on-surface uppercase tracking-widest">{trophy.description.split('.')[0]}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
