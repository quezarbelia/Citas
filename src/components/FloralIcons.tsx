import React from 'react';

interface FlowerIconProps {
  className?: string;
  size?: number;
  primaryColor?: string;
  secondaryColor?: string;
}

// 1. Minimalist Soft Clay 5-Petal Blossom (RoseFlower)
export const RoseFlower: React.FC<FlowerIconProps> = ({
  className = 'w-6 h-6',
  primaryColor = 'var(--theme-primary, #682832)',
  secondaryColor = 'var(--theme-secondary, #F1B5B8)',
}) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(32,32)">
      {[0, 72, 144, 216, 288].map((deg) => (
        <ellipse
          key={deg}
          cx="0"
          cy="-13"
          rx="8"
          ry="11"
          fill={secondaryColor}
          stroke={primaryColor}
          strokeWidth="1.5"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r="6.5" fill="#E9C46A" stroke={primaryColor} strokeWidth="1.5" />
    </g>
  </svg>
);

// 2. Sculpted Ceramic Tulip (TulipFlower)
export const TulipFlower: React.FC<FlowerIconProps> = ({
  className = 'w-6 h-6',
  primaryColor = 'var(--theme-primary, #682832)',
  secondaryColor = 'var(--theme-secondary, #F1B5B8)',
}) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M32 36V56" stroke="#48634E" strokeWidth="3" strokeLinecap="round" />
    <path d="M32 48C22 45 16 37 18 28C25 33 30 41 32 48Z" fill="#6E8B74" />
    <path d="M32 46C42 43 48 35 46 26C39 31 34 39 32 46Z" fill="#48634E" />
    <path d="M32 12C27 19 27 31 32 37C37 31 37 19 32 12Z" fill={secondaryColor} stroke={primaryColor} strokeWidth="1.5" />
    <path d="M32 37C24 37 19 29 20 18C26 18 30 25 32 37Z" fill={primaryColor} />
    <path d="M32 37C40 37 45 29 44 18C38 18 34 25 32 37Z" fill={primaryColor} />
  </svg>
);

// 3. Minimalist Golden Daisy (Sunflower)
export const Sunflower: React.FC<FlowerIconProps> = ({
  className = 'w-6 h-6',
  primaryColor = '#E9C46A',
  secondaryColor = '#F4A261',
}) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(32,32)">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <ellipse
          key={deg}
          cx="0"
          cy="-14"
          rx="6"
          ry="10"
          fill={deg % 90 === 0 ? primaryColor : secondaryColor}
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r="7.5" fill="#682832" />
      <circle cx="0" cy="0" r="3" fill="#FAF5EC" />
    </g>
  </svg>
);

// 4. Playful Clay Daisy (DaisyFlower)
export const DaisyFlower: React.FC<FlowerIconProps> = ({
  className = 'w-6 h-6',
  primaryColor = '#FFFDF9',
  secondaryColor = 'var(--theme-primary, #682832)',
}) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(32,32)">
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <ellipse
          key={deg}
          cx="0"
          cy="-13"
          rx="7"
          ry="10.5"
          fill={primaryColor}
          stroke={secondaryColor}
          strokeWidth="1.5"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r="6.5" fill="#E9C46A" stroke={secondaryColor} strokeWidth="1.5" />
    </g>
  </svg>
);

// 5. Minimalist Botanical Sprig (LavenderFlower)
export const LavenderFlower: React.FC<FlowerIconProps> = ({
  className = 'w-6 h-6',
  primaryColor = 'var(--theme-accent, #6E8B74)',
  secondaryColor = 'var(--theme-accent-dark, #48634E)',
}) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M32 56V14" stroke={secondaryColor} strokeWidth="2.5" strokeLinecap="round" />
    {[18, 28, 38].map((y) => (
      <g key={y}>
        <ellipse cx="24" cy={y} rx="4.5" ry="7" transform={`rotate(-30 24 ${y})`} fill={primaryColor} />
        <ellipse cx="40" cy={y} rx="4.5" ry="7" transform={`rotate(30 40 ${y})`} fill={primaryColor} />
      </g>
    ))}
    <ellipse cx="32" cy="12" rx="4" ry="6" fill={secondaryColor} />
  </svg>
);

// 6. Soft Blush Blossom (SakuraFlower)
export const SakuraFlower: React.FC<FlowerIconProps> = ({
  className = 'w-6 h-6',
  primaryColor = 'var(--theme-secondary, #F1B5B8)',
  secondaryColor = 'var(--theme-primary, #682832)',
}) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(32,32)">
      {[0, 72, 144, 216, 288].map((deg) => (
        <path
          key={deg}
          d="M0 -22 C-7 -16 -8 -7 0 0 C8 -7 7 -16 0 -22 Z"
          fill={primaryColor}
          stroke={secondaryColor}
          strokeWidth="1.2"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r="5" fill={secondaryColor} />
      <circle cx="0" cy="0" r="2" fill="#FFFDF9" />
    </g>
  </svg>
);

// 7. Orquídea Minimalista (OrchidFlower)
export const OrchidFlower: React.FC<FlowerIconProps> = ({
  className = 'w-6 h-6',
  primaryColor = 'var(--theme-primary, #682832)',
  secondaryColor = 'var(--theme-surface, #F7EAE4)',
}) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(32,32)">
      <path d="M0 -23 C-8 -17 -8 -7 0 0 C8 -7 8 -17 0 -23 Z" fill={secondaryColor} stroke={primaryColor} strokeWidth="1.5" />
      <path d="M-21 -4 C-15 -10 -7 -6 0 0 C-7 6 -15 2 -21 -4 Z" fill={secondaryColor} stroke={primaryColor} strokeWidth="1.5" />
      <path d="M21 -4 C15 -10 7 -6 0 0 C7 6 15 2 21 -4 Z" fill={secondaryColor} stroke={primaryColor} strokeWidth="1.5" />
      <path d="M0 19 C-9 13 -7 2 0 0 C7 2 9 13 0 19 Z" fill={primaryColor} />
      <circle cx="0" cy="3" r="3" fill="#E9C46A" />
    </g>
  </svg>
);

// 8. Lirio Minimalista (LilyFlower)
export const LilyFlower: React.FC<FlowerIconProps> = ({
  className = 'w-6 h-6',
  primaryColor = 'var(--theme-accent-dark, #48634E)',
  secondaryColor = 'var(--theme-surface, #F7EAE4)',
}) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(32,34)">
      <path d="M0 -24 C-9 -14 -6 -4 0 0 C6 -4 9 -14 0 -24 Z" fill={secondaryColor} stroke={primaryColor} strokeWidth="1.5" />
      <path d="M-20 -10 C-18 -2 -8 0 0 0 C-8 0 -18 -2 -20 -10 Z" fill={secondaryColor} stroke={primaryColor} strokeWidth="1.5" />
      <path d="M20 -10 C18 -2 8 0 0 0 C8 0 18 -2 20 -10 Z" fill={secondaryColor} stroke={primaryColor} strokeWidth="1.5" />
      <circle cx="0" cy="-6" r="3" fill="#E9C46A" />
    </g>
  </svg>
);

// Editorial Squiggle Wave Divider (Soft Clay Studio signature wave)
export const SquiggleWave: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-20 h-3',
  color = 'currentColor',
}) => (
  <svg className={className} viewBox="0 0 100 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M4 8 C 14 1, 24 15, 34 8 C 44 1, 54 15, 64 8 C 74 1, 84 15, 96 8"
      stroke={color}
      strokeWidth="2.6"
      strokeLinecap="round"
    />
  </svg>
);

// Editorial Scalloped Edge Border (Soft Clay & Nectar signature border)
export const ScallopDivider: React.FC<{
  className?: string;
  fill?: string;
  flip?: boolean;
}> = ({ className = 'w-full h-4', fill = 'var(--theme-primary, #682832)', flip = false }) => (
  <svg
    className={`${className} ${flip ? 'rotate-180' : ''} block`}
    viewBox="0 0 600 24"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M0,0 L600,0 L600,4 C585,24 565,24 550,4 C535,24 515,24 500,4 C485,24 465,24 450,4 C435,24 415,24 400,4 C385,24 365,24 350,4 C335,24 315,24 300,4 C285,24 265,24 250,4 C235,24 215,24 200,4 C185,24 165,24 150,4 C135,24 115,24 100,4 C85,24 65,24 50,4 C35,24 15,24 0,4 Z"
      fill={fill}
    />
  </svg>
);

// Guirnalda o Enredadera Floral decorativa
export const FloralDivider: React.FC<{ className?: string }> = ({ className = 'w-full h-8' }) => (
  <div className={`flex items-center justify-center gap-3 my-3 opacity-90 ${className}`}>
    <SquiggleWave className="w-14 h-3 text-[var(--theme-primary)] opacity-50" />
    <DaisyFlower className="w-5 h-5" />
    <RoseFlower className="w-5 h-5" />
    <DaisyFlower className="w-5 h-5" />
    <SquiggleWave className="w-14 h-3 text-[var(--theme-primary)] opacity-50" />
  </div>
);
