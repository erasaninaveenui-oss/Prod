import React from 'react';

interface SchoolLogoProps {
  className?: string;
  size?: number;
  variant?: 'light' | 'dark' | 'color';
}

export const SchoolLogo: React.FC<SchoolLogoProps> = ({ 
  className = '', 
  size = 120, 
  variant = 'color' 
}) => {
  // Color presets
  const navyColor = variant === 'light' ? '#ffffff' : '#1e3a8a'; // slate-900 / navy
  const orangeColor = variant === 'light' ? '#38bdf8' : '#f97316'; // amber/orange
  const wreathColor = variant === 'light' ? 'rgba(255, 255, 255, 0.8)' : '#1e3a8a';
  const paperColor = variant === 'light' ? '#1e293b' : '#ffffff';
  
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 220 220" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none ${className}`}
    >
      <g id="SchoolLogoGroup">
        {/* Definition for the arched text path */}
        <defs>
          <path id="textPathUpper" d="M 42,92 A 74,74 0 0,1 178,92" />
        </defs>

        {/* 5 Stars at the top */}
        <g id="Stars" fill={navyColor}>
          {/* Middle Star (Largest) */}
          <polygon points="110,18 112,23 118,23 113,27 115,32 110,29 105,32 107,27 102,23 108,23" />
          
          {/* Left Star 1 */}
          <polygon points="90,26 91.5,30 96,30 92,33 93.5,37 90,34.5 86.5,37 88,33 84,30 88.5,30" transform="rotate(-15, 90, 31.5)" />
          {/* Left Star 2 */}
          <polygon points="72,39 73,42.5 77,42.5 73.5,45 75,48.5 72,46.5 69,48.5 70.5,45 67,42.5 71,42.5" transform="rotate(-30, 72, 43.5)" />

          {/* Right Star 1 */}
          <polygon points="130,26 131.5,30 136,30 132,33 133.5,37 130,34.5 126.5,37 128,33 124,30 128.5,30" transform="rotate(15, 130, 31.5)" />
          {/* Right Star 2 */}
          <polygon points="148,39 149,42.5 153,42.5 149.5,45 151,48.5 148,46.5 145,48.5 146.5,45 143,42.5 147,42.5" transform="rotate(30, 148, 43.5)" />
        </g>

        {/* Outer Circular Boundary Rim Accent */}
        <circle cx="110" cy="110" r="102" stroke={wreathColor} strokeWidth="1" strokeDasharray="4 2" opacity="0.3" />
        <circle cx="110" cy="110" r="100" stroke={wreathColor} strokeWidth="1.5" opacity="0.8" />

        {/* Laurel Wreath */}
        <g id="LaurelWreath" stroke={wreathColor} strokeWidth="2.5" strokeLinecap="round" fill="none">
          {/* Left Wreath Branch */}
          <path d="M 110,196 C 45,190 28,135 28,85" />
          {/* Right Wreath Branch */}
          <path d="M 110,196 C 175,190 192,135 192,85" />
          
          {/* Leaves Left Side (Polished Leaf Clusters) */}
          <g fill={wreathColor} stroke="none">
            <path d="M 110,196 C 98,193 94,188 94,188 C 94,188 100,191 110,196 Z" />
            <path d="M 98,188 Q 80,183 82,174 Q 90,178 98,188 Z" />
            <path d="M 85,176 Q 66,168 70,158 Q 78,162 85,176 Z" />
            <path d="M 72,160 Q 52,148 58,138 Q 66,143 72,160 Z" />
            <path d="M 61,142 Q 43,128 50,118 Q 57,124 61,142 Z" />
            <path d="M 52,122 Q 36,106 44,96 Q 50,102 52,122 Z" />
            <path d="M 46,102 Q 32,84 41,75 Q 46,82 46,102 Z" />
            <path d="M 43,82 Q 31,63 42,55 Q 46,63 43,82 Z" />
            <path d="M 44,62 Q 35,43 47,37 Q 49,46 44,62 Z" />
            
            {/* Auxiliary inner leaf accents */}
            <path d="M 94,183 Q 84,171 90,166 Q 96,172 94,183 Z" />
            <path d="M 81,164 Q 70,150 78,145 Q 84,152 81,164 Z" />
            <path d="M 70,144 Q 58,130 67,124 Q 72,132 70,144 Z" />
            <path d="M 61,122 Q 50,108 59,102 Q 64,110 61,122 Z" />
            <path d="M 55,100 Q 46,85 55,80 Q 59,88 55,100 Z" />
          </g>

          {/* Leaves Right Side */}
          <g fill={wreathColor} stroke="none">
            <path d="M 110,196 C 122,193 126,188 126,188 C 126,188 120,191 110,196 Z" />
            <path d="M 122,188 Q 140,183 138,174 Q 130,178 122,188 Z" />
            <path d="M 135,176 Q 154,168 150,158 Q 142,162 135,176 Z" />
            <path d="M 148,160 Q 168,148 162,138 Q 154,143 148,160 Z" />
            <path d="M 159,142 Q 177,128 170,118 Q 163,124 159,142 Z" />
            <path d="M 168,122 Q 184,106 176,96 Q 170,102 168,122 Z" />
            <path d="M 174,102 Q 188,84 179,75 Q 174,82 174,102 Z" />
            <path d="M 177,82 Q 189,63 178,55 Q 174,63 177,82 Z" />
            <path d="M 176,62 Q 185,43 173,37 Q 171,46 176,62 Z" />

            {/* Auxiliary inner leaf accents right */}
            <path d="M 126,183 Q 136,171 130,166 Q 124,172 126,183 Z" />
            <path d="M 139,164 Q 150,150 142,145 Q 136,152 139,164 Z" />
            <path d="M 150,144 Q 162,130 153,124 Q 148,132 150,144 Z" />
            <path d="M 159,122 Q 170,108 161,102 Q 156,110 159,122 Z" />
            <path d="M 165,100 Q 174,85 165,80 Q 161,88 165,100 Z" />
          </g>
        </g>

        {/* Rising Sun Backdrop */}
        <g id="RisingSun">
          {/* Sun Core */}
          <path d="M 75,108 A 35,35 0 0,1 145,108 Z" fill={orangeColor} opacity="0.9" />
          
          {/* Sun Rays */}
          <g stroke={orangeColor} strokeWidth="1.5" strokeLinecap="round" opacity="0.8">
            <line x1="110" y1="73" x2="110" y2="60" />
            <line x1="97" y1="76" x2="91" y2="65" />
            <line x1="86" y1="83" x2="77" y2="74" />
            <line x1="77" y1="92" x2="66" y2="86" />
            <line x1="73" y1="104" x2="61" y2="101" />

            <line x1="123" y1="76" x2="129" y2="65" />
            <line x1="134" y1="83" x2="143" y2="74" />
            <line x1="143" y1="92" x2="154" y2="86" />
            <line x1="147" y1="104" x2="159" y2="101" />
          </g>

          {/* Letter 'I' inside the Sun */}
          <text 
            x="110" 
            y="98" 
            fontFamily="'Cinzel', 'Georgia', serif" 
            fontSize="20" 
            fontWeight="bold" 
            fill={navyColor} 
            textAnchor="middle"
          >
            I
          </text>
        </g>

        {/* Curved Branding Title Text: "IRA SPARKS" */}
        <text fontFamily="'Montserrat', 'Helvetica Neue', Arial, sans-serif" fontWeight="900" fontSize="19.5" fill={navyColor} letterSpacing="3">
          <textPath href="#textPathUpper" startOffset="50%" textAnchor="middle">
            IRA SPARKS
          </textPath>
        </text>

        {/* Open Book Graphics */}
        <g id="OpenBook">
          {/* Outer Cover Pages shadow/borders */}
          <path d="M 110,132 C 110,132 120,102 153,102 C 160,102 165,105 168,110 L 168,142 C 168,137 160,134 153,134 C 120,134 110,154 110,154 Z" fill={navyColor} />
          <path d="M 110,132 C 110,132 100,102 67,102 C 60,102 55,105 52,110 L 52,142 C 52,137 60,134 67,134 C 100,134 110,154 110,154 Z" fill={navyColor} />
          
          {/* Inner Pages (White paper space) */}
          <path d="M 110,130 C 110,130 119,104 151,104 C 156,104 161,106 164,110 L 164,140 C 164,136 156,132 151,132 C 119,132 110,150 110,150 Z" fill={paperColor} />
          <path d="M 110,130 C 110,130 101,104 69,104 C 64,104 59,106 56,110 L 56,140 C 56,136 64,132 69,132 C 101,132 110,150 110,150 Z" fill={paperColor} />

          {/* Book Red Margin guidelines (classic details) */}
          <path d="M 158,111 L 158,137" stroke={orangeColor} strokeWidth="1" opacity="0.6" />
          <path d="M 62,111 L 62,137" stroke={orangeColor} strokeWidth="1" opacity="0.6" />
        </g>

        {/* Calligraphy Fountain Pen Nib (Central separator) */}
        <g id="PenNib">
          {/* Nib Body */}
          <path d="M 110,114 L 114,124 L 114,142 Q 114,147 110,151 Q 106,147 106,142 L 106,124 Z" fill={navyColor} />
          {/* Nib Slit line */}
          <line x1="110" y1="114" x2="110" y2="135" stroke={paperColor} strokeWidth="0.8" />
          {/* Nib Breather Hole */}
          <circle cx="110" cy="130" r="1.2" fill={paperColor} />
        </g>

        {/* "E.M. SCHOOL" Typography */}
        <text 
          x="110" 
          y="174" 
          fontFamily="'Montserrat', 'Helvetica Neue', Arial, sans-serif" 
          fontWeight="800" 
          fontSize="10" 
          fill={navyColor} 
          letterSpacing="1.5" 
          textAnchor="middle"
        >
          E.M. SCHOOL
        </text>
      </g>
    </svg>
  );
};
