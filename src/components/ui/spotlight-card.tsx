import React, { useEffect, useRef, type ReactNode } from 'react';

export interface GlowCardProps {
  children?: ReactNode;
  className?: string;
  glowColor?: 'blue' | 'purple' | 'green' | 'red' | 'orange';
  size?: 'sm' | 'md' | 'lg';
  width?: string | number;
  height?: string | number;
  customSize?: boolean; // When true, ignores size prop and uses width/height or className
  style?: React.CSSProperties;
}

const glowColorMap = {
  blue: { base: 220, spread: 40 },
  purple: { base: 280, spread: 300 },
  green: { base: 120, spread: 200 },
  red: { base: 0, spread: 200 },
  orange: { base: 30, spread: 200 },
};

const sizeMap = {
  sm: 'w-48 h-64',
  md: 'w-64 h-80',
  lg: 'w-80 h-96',
};

const BEFORE_AFTER_STYLES = `
  [data-glow]::before,
  [data-glow]::after {
    pointer-events: none;
    content: "";
    position: absolute;
    inset: calc(var(--border-size) * -1);
    border: var(--border-size) solid transparent;
    border-radius: calc(var(--radius) * 1px);
    background-attachment: fixed;
    background-size: calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)));
    background-repeat: no-repeat;
    background-position: 50% 50%;
    -webkit-mask: linear-gradient(transparent, transparent), linear-gradient(white, white);
    -webkit-mask-clip: padding-box, border-box;
    -webkit-mask-composite: source-in;
    mask: linear-gradient(transparent, transparent), linear-gradient(white, white);
    mask-clip: padding-box, border-box;
    mask-composite: intersect;
  }

  [data-glow]::before {
    background-image: radial-gradient(
      calc(var(--spotlight-size) * 0.75) calc(var(--spotlight-size) * 0.75) at
      calc(var(--x, -999) * 1px)
      calc(var(--y, -999) * 1px),
      hsl(var(--hue, 220) calc(var(--saturation, 100) * 1%) calc(var(--lightness, 50) * 1%) / var(--border-spot-opacity, 1)), transparent 100%
    );
    filter: brightness(var(--border-brightness, 1.4));
  }

  [data-glow]::after {
    background-image: radial-gradient(
      calc(var(--spotlight-size) * 0.5) calc(var(--spotlight-size) * 0.5) at
      calc(var(--x, -999) * 1px)
      calc(var(--y, -999) * 1px),
      hsl(216 100% 96% / var(--border-light-opacity, 0.75)), transparent 100%
    );
  }

  [data-glow] > [data-glow-inner] {
    position: absolute;
    inset: 0;
    will-change: filter;
    opacity: var(--outer, 0.55);
    border-radius: calc(var(--radius) * 1px);
    border-width: calc(var(--border-size) * 20);
    filter: blur(calc(var(--border-size) * 10));
    background: none;
    pointer-events: none;
    border: none;
  }
`;

let pointerListenerCount = 0;
const glowCards = new Set<HTMLDivElement>();

function syncAllPointers(e: PointerEvent) {
  const x = e.clientX.toFixed(2);
  const xp = (e.clientX / window.innerWidth).toFixed(2);
  const y = e.clientY.toFixed(2);
  const yp = (e.clientY / window.innerHeight).toFixed(2);

  glowCards.forEach((el) => {
    el.style.setProperty('--x', x);
    el.style.setProperty('--xp', xp);
    el.style.setProperty('--y', y);
    el.style.setProperty('--yp', yp);
  });
}

function ensureGlowStyles() {
  if (typeof document === 'undefined') return;
  if (document.getElementById('tulasi-glow-card-styles')) return;
  const styleEl = document.createElement('style');
  styleEl.id = 'tulasi-glow-card-styles';
  styleEl.textContent = BEFORE_AFTER_STYLES;
  document.head.appendChild(styleEl);
}

const GlowCard: React.FC<GlowCardProps> = ({
  children,
  className = '',
  glowColor = 'blue',
  size = 'md',
  width,
  height,
  customSize = false,
  style,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGlowStyles();
    const el = cardRef.current;
    if (el) glowCards.add(el);

    if (pointerListenerCount === 0) {
      document.addEventListener('pointermove', syncAllPointers, { passive: true });
    }
    pointerListenerCount += 1;

    return () => {
      if (el) glowCards.delete(el);
      pointerListenerCount -= 1;
      if (pointerListenerCount === 0) {
        document.removeEventListener('pointermove', syncAllPointers);
      }
    };
  }, []);

  const { base, spread } = glowColorMap[glowColor];

  const getSizeClasses = () => {
    if (customSize) {
      return '';
    }
    return sizeMap[size];
  };

  const getInlineStyles = (): React.CSSProperties => {
    const baseStyles: React.CSSProperties & Record<string, string | number> = {
      '--base': base,
      '--spread': spread,
      '--radius': '16',
      '--border': '2',
      '--backdrop': 'hsl(0 0% 60% / 0.12)',
      '--backup-border': 'var(--backdrop)',
      '--size': '240',
      '--outer': '0.5',
      '--border-size': 'calc(var(--border, 2) * 1px)',
      '--spotlight-size': 'calc(var(--size, 220) * 1px)',
      '--hue': 'calc(var(--base) + (var(--xp, 0) * var(--spread, 0)))',
      backgroundImage: `radial-gradient(
        var(--spotlight-size) var(--spotlight-size) at
        calc(var(--x, -999) * 1px)
        calc(var(--y, -999) * 1px),
        hsl(var(--hue, 220) calc(var(--saturation, 90) * 1%) calc(var(--lightness, 58) * 1%) / var(--bg-spot-opacity, 0.12)), transparent
      )`,
      backgroundColor: 'var(--backdrop, transparent)',
      backgroundSize:
        'calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)))',
      backgroundPosition: '50% 50%',
      backgroundAttachment: 'fixed',
      border: 'var(--border-size) solid var(--backup-border)',
      position: 'relative',
      touchAction: 'pan-y',
      ...style,
    };

    if (width !== undefined) {
      baseStyles.width = typeof width === 'number' ? `${width}px` : width;
    }
    if (height !== undefined) {
      baseStyles.height = typeof height === 'number' ? `${height}px` : height;
    }

    return baseStyles;
  };

  return (
    <div
      ref={cardRef}
      data-glow=""
      style={getInlineStyles()}
      className={`
        ${getSizeClasses()}
        ${!customSize ? 'aspect-[3/4]' : ''}
        rounded-2xl
        relative
        ${className}
      `}
    >
      <div data-glow-inner="" aria-hidden="true" />
      {children}
    </div>
  );
};

export { GlowCard };
