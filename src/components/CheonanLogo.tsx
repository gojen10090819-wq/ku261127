import React from 'react';

interface CheonanLogoProps {
  compact?: boolean;
}

export const CheonanLogo: React.FC<CheonanLogoProps> = ({ compact = false }) => {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      {/* 4-color clover/butterfly emblem matching 사회복지법인 중문복지재단 천안시시니어클럽 */}
      <svg
        viewBox="0 0 64 58"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={compact ? 'w-7 h-6 shrink-0' : 'w-9 h-8 sm:w-10 sm:h-9 shrink-0'}
        aria-hidden="true"
      >
        {/* Top-left warm orange crescent */}
        <path
          d="M28 24C25 14 14 10 8 17C3 23 7 34 19 34C23 34 27 32 29 30C20 30 14 25 16 20C18 15 24 17 28 24Z"
          fill="#E87A38"
        />
        <path
          d="M29 29C18 33 6 29 6 19C6 11 15 6 23 11C28 14 29 20 29 24C25 15 16 14 13 19C10 25 18 29 29 29Z"
          fill="#E87A38"
        />
        {/* Top-right sky blue crescent */}
        <path
          d="M35 28C39 16 49 12 56 17C61 21 60 32 51 35C45 37 39 34 36 30C44 33 52 29 51 22C50 17 42 18 35 28Z"
          fill="#5584C4"
        />
        {/* Bottom-left deep red crescent */}
        <path
          d="M27 33C17 34 11 42 15 49C18 54 27 53 31 45C32 42 31 38 29 35C28 43 23 47 19 44C16 41 20 35 27 33Z"
          fill="#C9181E"
        />
        {/* Bottom-right olive green crescent */}
        <path
          d="M33 32C43 31 50 38 47 46C44 52 35 51 31 44C30 41 31 37 32 34C34 42 39 45 42 42C45 39 41 34 33 32Z"
          fill="#6C7D32"
        />
      </svg>

      <span className="flex flex-col leading-none text-left">
        <span
          className={`font-medium tracking-tight text-[#333B48] ${
            compact ? 'text-[10px]' : 'text-[10px] sm:text-[11px]'
          }`}
        >
          사회복지법인 중문복지재단
        </span>
        <span
          className={`font-bold tracking-tight text-[#141821] mt-0.5 ${
            compact ? 'text-sm' : 'text-base sm:text-[18px]'
          }`}
        >
          천안시시니어클럽
        </span>
      </span>
    </span>
  );
};
