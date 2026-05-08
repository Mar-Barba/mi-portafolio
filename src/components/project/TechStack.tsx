import React from 'react';
import { useDarkMode } from '../../contexts/DarkModeContext';
import { useThemeColors } from '../../hooks/useThemeColors';
import { withAlpha } from '../../hooks/useThemeColors';

interface TechStackProps {
  technologies: string[];
}

const TechStack: React.FC<TechStackProps> = ({ technologies }) => {
  const { isDarkMode } = useDarkMode();
  const themeColors = useThemeColors();

  return (
    <div className="flex flex-wrap gap-3">
      {technologies.map((tech) => (
        <span 
          key={tech} 
          className="px-4 py-2 rounded-full text-sm font-medium" 
          style={{ 
            backgroundColor: isDarkMode ? withAlpha(themeColors.colors.sky[300], 0.2) : themeColors.colors.sky[50], 
            color: isDarkMode ? themeColors.colors.sky[300] : themeColors.text.sky
          }}
        >
          {tech}
        </span>
      ))}
    </div>
  );
};

export default TechStack;