import { useState } from 'react';
import type { AccentTheme } from '@/types';
import { getAccentStyles } from '@/lib/accent';

interface MemberAvatarProps {
  name: string;
  initials: string;
  photo: string;
  accent?: AccentTheme;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const SIZE_CLASSES = {
  sm: 'h-10 w-10 text-xs',
  md: 'h-14 w-14 text-sm',
  lg: 'h-20 w-20 text-lg',
  xl: 'h-24 w-24 text-xl',
};

export function MemberAvatar({
  name,
  initials,
  photo,
  accent = 'violet',
  size = 'md',
}: MemberAvatarProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const styles = getAccentStyles(accent);

  return (
    <div
      className={`relative shrink-0 rounded-2xl overflow-hidden border border-slate-700/60 bg-gradient-to-br from-slate-800/90 via-slate-900 to-[#060913] ring-1 ${styles.ring} flex items-center justify-center ${SIZE_CLASSES[size]}`}
    >
      {!imgFailed ? (
        <img
          src={photo}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <>
          <div
            aria-hidden="true"
            className={`absolute inset-0 bg-gradient-to-br ${styles.glow} opacity-80`}
          />
          <span className="relative font-display font-semibold tracking-wider text-slate-100">
            {initials}
          </span>
        </>
      )}
    </div>
  );
}
