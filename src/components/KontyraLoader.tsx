import React from 'react';
import { KontyraLogo } from './KontyraLogo';

export interface KontyraLoaderProps {
  variant?: 'neural-pulse' | 'laser-trace' | 'chromatic-sweep' | 'micro';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  label?: string;
  className?: string;
  customLogoNode?: React.ReactNode;
}

export const KontyraLoader: React.FC<KontyraLoaderProps> = ({
  variant = 'neural-pulse',
  size = 'md',
  label,
  className = '',
  customLogoNode,
}) => {
  const sizeMap = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  if (variant === 'micro') {
    return (
      <span className={`inline-flex items-center gap-2 ${className}`}>
        <span className="w-3.5 h-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin shrink-0" />
        {label && <span>{label}</span>}
      </span>
    );
  }

  return (
    <div className={`flex flex-col items-center justify-center gap-3 ${className}`}>
      <div className="relative flex items-center justify-center">
        <div className={`${sizeMap[size]} border-2 border-white/20 border-t-white rounded-full animate-spin`} />
      </div>
      {label && <p className="text-xs font-mono text-zinc-400 animate-pulse">{label}</p>}
    </div>
  );
};

export default KontyraLoader;
