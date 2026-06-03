import React from 'react';
import { useLiturgicalTheme } from '../context/LiturgicalContext';
import { motion } from 'framer-motion';

export const AuraBackground: React.FC = () => {
  const { colors } = useLiturgicalTheme();

  return (
    <div className="fixed inset-0 -z-10 bg-[#FAF9F6] overflow-hidden pointer-events-none">
      {/* Background Mesh Gradients */}
      <motion.div
        animate={{
          x: [0, 30, -10, 0],
          y: [0, -20, 20, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        className="aura-blob w-[600px] h-[600px] -top-48 -left-48"
        style={{
          background: `radial-gradient(circle, ${colors.primary} 0%, transparent 65%)`,
          opacity: 0.08
        }}
      />
      <motion.div
        animate={{
          x: [0, -20, 30, 0],
          y: [0, 30, -15, 0],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="aura-blob w-[800px] h-[800px] top-1/3 -right-48"
        style={{
          background: `radial-gradient(circle, ${colors.accent} 0%, transparent 60%)`,
          opacity: 0.06
        }}
      />
      <motion.div
        animate={{
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="aura-blob w-[500px] h-[500px] bottom-0 left-1/4"
        style={{
          background: `radial-gradient(circle, ${colors.primary} 0%, transparent 65%)`,
          opacity: 0.05
        }}
      />
    </div>
  );
};
