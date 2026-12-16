import React from 'react';
import { motion } from 'motion/react';
import { useLiturgicalTheme } from '../context/LiturgicalContext';

interface SectionHeaderProps {
  title: string;
  subtitle: string;
  animateTitle?: boolean;
  marginBottomClass?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  animateTitle = false,
  marginBottomClass = 'mb-16',
}) => {
  const { colors } = useLiturgicalTheme();

  return (
    <div className={`text-center max-w-2xl mx-auto ${marginBottomClass}`}>
      {animateTitle ? (
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-serif font-bold text-slate-800 mb-4"
        >
          {title}
        </motion.h2>
      ) : (
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-800 mb-4">
          {title}
        </h2>
      )}

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="w-16 h-1 mx-auto my-4 rounded-full"
        style={{ backgroundColor: colors.primary }}
      />

      <p className="text-slate-500 font-medium text-sm md:text-base">{subtitle}</p>
    </div>
  );
};
