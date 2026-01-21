
import React from 'react';

interface MangaPanelProps {
  index: number;
  title: string;
}

const MangaPanel: React.FC<MangaPanelProps> = ({ index, title }) => {
  // Variations for "hand-drawn" shapes
  const paths = [
    "M10,20 Q40,10 90,20 T180,20",
    "M20,10 C50,40 150,40 180,10",
    "M10,80 Q90,100 190,80",
    "M15,15 L185,15 L180,185 L20,180 Z"
  ];

  const colors = ['#E5DCD3', '#D9E2D5', '#C9D6DE', '#D7C8C9'];

  return (
    <div className="relative w-full aspect-square border-2 border-[#5A4D41] p-1 bg-white rounded-lg shadow-sm">
      <svg viewBox="0 0 200 200" className="w-full h-full">
        {/* Background blobs for "AI Art" feel */}
        <circle cx="100" cy="100" r="60" fill={colors[index % colors.length]} fillOpacity="0.2" />
        
        {/* Abstract "Character" Silhouette */}
        <path 
          d={paths[index % paths.length]} 
          stroke="#5A4D41" 
          strokeWidth="1.5" 
          fill="none" 
          strokeLinecap="round"
        />
        
        {/* Panel Number */}
        <text x="10" y="25" fontSize="12" fill="#5A4D41" fontWeight="bold">0{index + 1}</text>
        
        {/* Subtle Decorative elements */}
        <circle cx="150" cy="150" r="5" stroke="#5A4D41" fill="none" />
        <line x1="170" y1="30" x2="190" y2="50" stroke="#5A4D41" strokeOpacity="0.3" />
      </svg>
      <div className="absolute bottom-2 left-0 right-0 text-center px-2">
        <p className="text-[10px] text-[#8C7B6C] font-medium leading-tight">{title}</p>
      </div>
    </div>
  );
};

export default MangaPanel;
