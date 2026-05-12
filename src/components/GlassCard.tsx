import React from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  glowOnHover?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className = "", 
  hoverEffect = false,
  glowOnHover = false 
}) => {
  return (
    <motion.div
      whileHover={hoverEffect ? { y: -8, scale: 1.02 } : {}}
      className={`glass-card p-6 overflow-hidden relative group transition-shadow ${className} ${glowOnHover ? 'hover:shadow-[0_0_20px_var(--glow-color)] transition-shadow duration-500' : ''}`}
    >
      <div className="relative z-10">{children}</div>
      
      {/* Decorative inner glow */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
    </motion.div>
  );
};
