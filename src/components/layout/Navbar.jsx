import React, { useState } from "react";
import { Menu, X } from "lucide-react";

export function Navbar({ activeSection, onNavClick }) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Heritage", id: "hero" },
    { label: "Childhood", id: "childhood" },
    { label: "Barcelona", id: "barcelona" },
    { label: "Argentina", id: "argentina" },
    { label: "Trophy Room", id: "trophies" },
    { label: "Legacy", id: "legacy" }
  ];

  return (
    <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-margin-desktop py-4 bg-surface-dim/15 backdrop-blur-xl border-b border-white/10">
      <div className="font-display-serif text-2xl font-bold tracking-tighter text-on-surface">
        MESSI
      </div>
      
      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-8">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavClick(item.id)}
            className={`font-label-caps text-xs uppercase tracking-widest pb-1 transition-all duration-300 border-b-2 hover:text-primary ${
              activeSection === item.id 
                ? "text-primary border-primary" 
                : "text-on-surface/70 border-transparent"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Menu Action */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="active:scale-95 transition-transform text-primary hover:text-white"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-surface-dim/95 backdrop-blur-2xl border-b border-white/10 flex flex-col items-center py-8 gap-6 md:hidden z-50">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onNavClick(item.id);
                setIsOpen(false);
              }}
              className={`font-label-caps text-sm uppercase tracking-widest transition-all ${
                activeSection === item.id ? "text-primary font-semibold" : "text-on-surface/70"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
