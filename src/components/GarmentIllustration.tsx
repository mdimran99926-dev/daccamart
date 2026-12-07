import { useState } from 'react';
import { GarmentKind } from '../types/store';

interface GarmentVisualProps {
  src?: string;
  alt: string;
  garmentKind: GarmentKind;
  primaryHex: string;
  accentHex?: string;
  pattern?: 'solid' | 'stripe' | 'pique' | 'herringbone';
  className?: string;
  imgClassName?: string;
}

export function GarmentIllustration({
  garmentKind,
  primaryHex,
  accentHex = '#E2E8F0',
  pattern = 'solid',
  label,
}: {
  garmentKind: GarmentKind;
  primaryHex: string;
  accentHex?: string;
  pattern?: 'solid' | 'stripe' | 'pique' | 'herringbone';
  label?: string;
}) {
  const uid = `${garmentKind}-${primaryHex.replace('#', '')}-${pattern}`;
  const isLight = primaryHex.toUpperCase() === '#F3F4F6';
  const strokeColor = isLight ? '#94A3B8' : 'rgba(255,255,255,0.22)';
  const buttonColor = isLight ? '#CBD5E1' : 'rgba(255,255,255,0.72)';

  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[#F1F1EE] p-6 select-none">
      <svg
        viewBox="0 0 320 240"
        className="h-full w-full max-w-[260px] drop-shadow-[0_12px_20px_rgba(17,24,39,0.08)]"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`weave-${uid}`} width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="8" height="8" fill={primaryHex} />
            {pattern === 'stripe' && (
              <rect x="0" y="0" width="2.5" height="8" fill={accentHex} opacity="0.88" />
            )}
            {pattern === 'pique' && (
              <circle cx="4" cy="4" r="0.8" fill="rgba(0,0,0,0.16)" />
            )}
            {pattern === 'herringbone' && (
              <path
                d="M0 4 L4 0 L8 4 M0 8 L4 4 L8 8"
                stroke={accentHex}
                strokeWidth="0.7"
                fill="none"
                opacity="0.7"
              />
            )}
          </pattern>
        </defs>

        {garmentKind === 'shirt' && (
          <g>
            {/* Shirt body */}
            <path
              d="M112 36 L138 28 L160 40 L182 28 L208 36 L256 64 L240 108 L216 96 L216 208 L104 208 L104 96 L80 108 L64 64 Z"
              fill={`url(#weave-${uid})`}
              stroke={strokeColor}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            {/* Collar */}
            <path
              d="M138 28 L160 54 L182 28 L172 22 L160 32 L148 22 Z"
              fill={primaryHex}
              stroke={strokeColor}
              strokeWidth="1.4"
            />
            {/* Placket & Buttons */}
            <line x1="160" y1="54" x2="160" y2="206" stroke={strokeColor} strokeWidth="1.2" />
            {[74, 102, 130, 158, 186].map((y) => (
              <circle key={y} cx="160" cy={y} r="2.3" fill={buttonColor} />
            ))}
            {/* Pocket */}
            <path
              d="M178 88 L202 88 L202 114 L190 120 L178 114 Z"
              fill="none"
              stroke={strokeColor}
              strokeWidth="1.2"
            />
          </g>
        )}

        {garmentKind === 'polo' && (
          <g>
            {/* Polo silhouette */}
            <path
              d="M116 40 L140 30 L160 42 L180 30 L204 40 L250 68 L234 110 L212 98 L212 206 L108 206 L108 98 L86 110 L70 68 Z"
              fill={`url(#weave-${uid})`}
              stroke={strokeColor}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            {/* Ribbed collar */}
            <path
              d="M140 30 L160 56 L180 30 L170 24 L160 34 L150 24 Z"
              fill={primaryHex}
              stroke={strokeColor}
              strokeWidth="1.5"
            />
            {/* Placket */}
            <rect
              x="154"
              y="54"
              width="12"
              height="44"
              rx="1"
              fill={primaryHex}
              stroke={strokeColor}
              strokeWidth="1.2"
            />
            <circle cx="160" cy="68" r="2.2" fill={buttonColor} />
            <circle cx="160" cy="84" r="2.2" fill={buttonColor} />
          </g>
        )}

        {garmentKind === 'sweatshirt' && (
          <g>
            {/* Crewneck / Sweatshirt silhouette */}
            <path
              d="M112 42 C132 54 188 54 208 42 L256 72 L242 184 L222 184 L216 96 L216 206 L104 206 L104 96 L98 184 L78 184 L64 72 Z"
              fill={`url(#weave-${uid})`}
              stroke={strokeColor}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            {/* Ribbed crew collar + V insert */}
            <path
              d="M124 42 C142 58 178 58 196 42"
              fill="none"
              stroke={strokeColor}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M150 54 L160 72 L170 54 Z"
              fill="none"
              stroke={strokeColor}
              strokeWidth="1.3"
            />
            {/* Ribbed hem */}
            <rect
              x="104"
              y="192"
              width="112"
              height="14"
              fill={accentHex || primaryHex}
              opacity="0.35"
            />
          </g>
        )}
      </svg>
      {label && (
        <span className="absolute bottom-3 left-3 text-[11px] font-medium tracking-wide text-[#52524E] uppercase">
          {label}
        </span>
      )}
    </div>
  );
}

export function ProductVisual({
  src,
  alt,
  garmentKind,
  primaryHex,
  accentHex,
  pattern,
  className = '',
  imgClassName = '',
}: GarmentVisualProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <GarmentIllustration
          garmentKind={garmentKind}
          primaryHex={primaryHex}
          accentHex={accentHex}
          pattern={pattern}
        />
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#F1F1EE] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
