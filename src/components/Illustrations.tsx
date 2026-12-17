import React from 'react';

interface DuckProps {
  mood?: 'happy' | 'quack' | 'bread' | 'peek';
  size?: number;
  className?: string;
}

export const DuckMascot: React.FC<DuckProps> = ({
  mood = 'happy',
  size = 130,
  className = '',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Kavi the Duck mascot"
    >
      <ellipse cx="80" cy="144" rx="38" ry="7" fill="#4A3B32" fillOpacity="0.1" />

      {/* Feet */}
      <path
        d="M64 128 L60 140 M60 140 L52 142 M60 140 L60 144 M60 140 L67 142"
        stroke="#F59E0B"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M96 128 L100 140 M100 140 L93 142 M100 140 L100 144 M100 140 L108 142"
        stroke="#F59E0B"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Chubby Body */}
      <ellipse
        cx="80"
        cy="102"
        rx="44"
        ry="34"
        fill="#FFFDF7"
        stroke="#4A3B32"
        strokeWidth="3"
      />

      {/* Wing */}
      <path
        d={
          mood === 'quack'
            ? 'M116 92 C135 74, 141 92, 122 108'
            : 'M108 92 C124 94, 125 113, 104 113'
        }
        fill="#FFF6E5"
        stroke="#4A3B32"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Head */}
      <circle
        cx="80"
        cy="54"
        r="30"
        fill="#FFFDF7"
        stroke="#4A3B32"
        strokeWidth="3"
      />

      {/* Little tuft */}
      <path
        d="M76 25 C74 16, 82 16, 81 24 C84 18, 90 20, 86 26"
        stroke="#4A3B32"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />

      {/* Rosy Cheeks */}
      <ellipse cx="58" cy="58" rx="6" ry="3.5" fill="#FFB5C8" fillOpacity="0.85" />
      <ellipse cx="102" cy="58" rx="6" ry="3.5" fill="#FFB5C8" fillOpacity="0.85" />

      {/* Round Glasses */}
      <circle cx="66" cy="50" r="9.5" fill="#FFFFFF" fillOpacity="0.35" stroke="#3D312A" strokeWidth="2.5" />
      <circle cx="94" cy="50" r="9.5" fill="#FFFFFF" fillOpacity="0.35" stroke="#3D312A" strokeWidth="2.5" />
      <path d="M75.5 50 Q80 47 84.5 50" stroke="#3D312A" strokeWidth="2.3" fill="none" />
      <path d="M51 48 L56.5 50" stroke="#3D312A" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M103.5 50 L109 48" stroke="#3D312A" strokeWidth="2.2" strokeLinecap="round" />

      {/* Eyes */}
      <circle cx="66" cy="50" r="2.8" fill="#3D312A" />
      <circle cx="94" cy="50" r="2.8" fill="#3D312A" />
      <circle cx="67" cy="48.8" r="1" fill="#FFFFFF" />
      <circle cx="95" cy="48.8" r="1" fill="#FFFFFF" />

      {/* Beak */}
      {mood === 'quack' ? (
        <g>
          <ellipse cx="80" cy="63" rx="12" ry="6.2" fill="#FBBF24" stroke="#4A3B32" strokeWidth="2.5" />
          <ellipse cx="80" cy="70" rx="9" ry="4.2" fill="#F59E0B" stroke="#4A3B32" strokeWidth="2.4" />
        </g>
      ) : (
        <path
          d="M68 61 Q80 56 92 61 Q90 70 80 70 Q70 70 68 61 Z"
          fill="#FBBF24"
          stroke="#4A3B32"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      )}

      {/* Bread slice */}
      {mood === 'bread' && (
        <g transform="translate(88, 56) rotate(12)">
          <rect x="0" y="0" width="24" height="22" rx="5" fill="#FDE68A" stroke="#92400E" strokeWidth="2.2" />
          <rect x="4" y="4" width="16" height="14" rx="3" fill="#FFFBEB" />
        </g>
      )}
    </svg>
  );
};

export const CloudSvg: React.FC<{ className?: string; width?: number }> = ({
  className = '',
  width = 120,
}) => (
  <svg width={width} viewBox="0 0 140 72" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path
      d="M28 58 H110 C123 58 132 49 132 38 C132 28 124 20 114 20 C112 9 101 2 89 2 C77 2 68 9 65 18 C61 15 56 14 50 14 C37 14 27 24 27 36 C16 37 8 44 8 51 C8 55 15 58 28 58 Z"
      fill="#FFFFFF"
      fillOpacity="0.92"
    />
  </svg>
);

export const FlowerSvg: React.FC<{
  color?: string;
  size?: number;
  className?: string;
}> = ({ color = '#FFB5C8', size = 34, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="24" cy="11" r="7.5" fill={color} stroke="#4A3B32" strokeWidth="2" />
    <circle cx="36" cy="20" r="7.5" fill={color} stroke="#4A3B32" strokeWidth="2" />
    <circle cx="31" cy="34" r="7.5" fill={color} stroke="#4A3B32" strokeWidth="2" />
    <circle cx="17" cy="34" r="7.5" fill={color} stroke="#4A3B32" strokeWidth="2" />
    <circle cx="12" cy="20" r="7.5" fill={color} stroke="#4A3B32" strokeWidth="2" />
    <circle cx="24" cy="24" r="6.8" fill="#FDE68A" stroke="#4A3B32" strokeWidth="2" />
  </svg>
);

export const MushroomSvg: React.FC<{ size?: number; className?: string }> = ({
  size = 54,
  className = '',
}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M24 34 L22 54 C22 56 42 56 42 54 L40 34 Z" fill="#FFF5E4" stroke="#4A3B32" strokeWidth="2.4" />
    <path
      d="M8 36 C8 18 20 10 32 10 C44 10 56 18 56 36 Z"
      fill="#FF8FA3"
      stroke="#4A3B32"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <circle cx="22" cy="24" r="4" fill="#FFFDF7" />
    <circle cx="37" cy="19" r="3.2" fill="#FFFDF7" />
    <circle cx="44" cy="29" r="3.5" fill="#FFFDF7" />
  </svg>
);

export const CottageSvg: React.FC<{ size?: number; className?: string }> = ({
  size = 110,
  className = '',
}) => (
  <svg width={size} height={size} viewBox="0 0 120 110" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="82" y="20" width="12" height="22" rx="3" fill="#FFD6BA" stroke="#4A3B32" strokeWidth="2.4" />
    <rect x="24" y="48" width="72" height="52" rx="8" fill="#FFFDF7" stroke="#4A3B32" strokeWidth="2.6" />
    <path d="M14 52 L60 16 L106 52 Z" fill="#FFB5C8" stroke="#4A3B32" strokeWidth="2.6" strokeLinejoin="round" />
    <path d="M50 100 V74 C50 68 70 68 70 74 V100 Z" fill="#FDE68A" stroke="#4A3B32" strokeWidth="2.4" />
    <circle cx="65" cy="86" r="2" fill="#4A3B32" />
    <rect x="31" y="64" width="13" height="13" rx="3" fill="#BAE0FF" stroke="#4A3B32" strokeWidth="2" />
    <rect x="76" y="64" width="13" height="13" rx="3" fill="#BAE0FF" stroke="#4A3B32" strokeWidth="2" />
  </svg>
);

export const BunnyKeychainSvg: React.FC<{ size?: number; className?: string }> = ({
  size = 70,
  className = '',
}) => (
  <svg width={size} height={size * 1.4} viewBox="0 0 80 112" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Beaded chain */}
    <circle cx="40" cy="8" r="4" fill="#BAE0FF" stroke="#4A3B32" strokeWidth="1.8" />
    <circle cx="40" cy="18" r="4" fill="#FDE68A" stroke="#4A3B32" strokeWidth="1.8" />
    <circle cx="40" cy="28" r="4" fill="#FFB5C8" stroke="#4A3B32" strokeWidth="1.8" />
    {/* Bunny ears */}
    <ellipse cx="28" cy="48" rx="9" ry="18" transform="rotate(-12 28 48)" fill="#FFFDF7" stroke="#4A3B32" strokeWidth="2.4" />
    <ellipse cx="52" cy="48" rx="9" ry="18" transform="rotate(12 52 48)" fill="#FFFDF7" stroke="#4A3B32" strokeWidth="2.4" />
    <ellipse cx="28" cy="49" rx="4.5" ry="10" transform="rotate(-12 28 49)" fill="#FFB5C8" />
    <ellipse cx="52" cy="49" rx="4.5" ry="10" transform="rotate(12 52 49)" fill="#FFB5C8" />
    {/* Bunny head */}
    <ellipse cx="40" cy="76" rx="26" ry="22" fill="#FFFDF7" stroke="#4A3B32" strokeWidth="2.5" />
    <circle cx="31" cy="74" r="2.6" fill="#3D312A" />
    <circle cx="49" cy="74" r="2.6" fill="#3D312A" />
    <ellipse cx="24" cy="79" rx="4" ry="2.2" fill="#FFB5C8" />
    <ellipse cx="56" cy="79" rx="4" ry="2.2" fill="#FFB5C8" />
    <path d="M37 80 Q40 83 43 80" stroke="#3D312A" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const SparkleSvg: React.FC<{
  size?: number;
  color?: string;
  className?: string;
}> = ({ size = 24, color = '#FDE047', className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path
      d="M16 2 L19.5 12.5 L30 16 L19.5 19.5 L16 30 L12.5 19.5 L2 16 L12.5 12.5 Z"
      fill={color}
      stroke="#4A3B32"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);
