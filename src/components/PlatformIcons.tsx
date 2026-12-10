import React from 'react';

export function PlatformLogo({ id }: { id: string }) {
  switch (id) {
    case 'spotify':
      return (
        <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
          <circle cx="16" cy="16" r="15" fill="#1ED760" />
          <path
            d="M9.5 12.2C14.1 10.8 19.6 11.1 23.2 13.1M10.4 16.3C14.1 15.2 18.4 15.5 21.5 17.2M11.3 20.1C14.2 19.2 17.5 19.4 19.9 20.8"
            fill="none"
            stroke="#062210"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'apple':
      return (
        <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
          <defs>
            <linearGradient id="applePodGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D466FF" />
              <stop offset="100%" stopColor="#851CC9" />
            </linearGradient>
          </defs>
          <rect x="1" y="1" width="30" height="30" rx="7" fill="url(#applePodGrad)" />
          <circle cx="16" cy="14" r="9.5" fill="none" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.7" />
          <circle cx="16" cy="14" r="6" fill="none" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="1.7" />
          <circle cx="16" cy="13.5" r="2.6" fill="#FFFFFF" />
          <path d="M13.2 24.5C13.2 20.4 14.3 18.2 16 18.2C17.7 18.2 18.8 20.4 18.8 24.5Z" fill="#FFFFFF" />
        </svg>
      );
    case 'google':
      return (
        <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
          <rect x="3.5" y="12.5" width="3.5" height="7" rx="1.75" fill="#4285F4" />
          <rect x="9" y="8" width="3.5" height="16" rx="1.75" fill="#EA4335" />
          <rect x="14.25" y="3.5" width="3.5" height="25" rx="1.75" fill="#FBBC05" />
          <rect x="19.5" y="8" width="3.5" height="16" rx="1.75" fill="#34A853" />
          <rect x="25" y="12.5" width="3.5" height="7" rx="1.75" fill="#4285F4" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
          <rect x="1.5" y="6" width="29" height="20" rx="5.5" fill="#FF0000" />
          <path d="M13 11.2L21.5 16L13 20.8V11.2Z" fill="#FFFFFF" />
        </svg>
      );
    case 'amazon':
      return (
        <svg viewBox="0 0 42 28" width="36" height="24" aria-hidden="true">
          <text
            x="21"
            y="14"
            textAnchor="middle"
            fontFamily="var(--font-display), system-ui, sans-serif"
            fontWeight="800"
            fontSize="11.5"
            letterSpacing="-0.02em"
            fill="#25D1DA"
          >
            music
          </text>
          <path
            d="M8 19.5C15 24 27 24 34 19.2"
            fill="none"
            stroke="#25D1DA"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M31 18.2L35 19L33.5 22.8"
            fill="none"
            stroke="#25D1DA"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return null;
  }
}

export function SocialIcon({ id }: { id: string }) {
  switch (id) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'twitter':
      return (
        <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
          <path d="M21.5 6.6a8.2 8.2 0 0 1-2.36.65 4.12 4.12 0 0 0 1.8-2.27 8.2 8.2 0 0 1-2.6 1 4.1 4.1 0 0 0-7 3.74A11.64 11.64 0 0 1 2.9 5.42a4.1 4.1 0 0 0 1.27 5.48 4.07 4.07 0 0 1-1.86-.51v.05a4.1 4.1 0 0 0 3.29 4.02 4.1 4.1 0 0 1-1.85.07 4.1 4.1 0 0 0 3.83 2.85A8.24 8.24 0 0 1 2 19.08a11.6 11.6 0 0 0 6.29 1.84c7.55 0 11.68-6.25 11.68-11.68 0-.18 0-.35-.01-.53a8.35 8.35 0 0 0 2.04-2.11Z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.94V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
        </svg>
      );
    default:
      return null;
  }
}

export function PillarIcon({ id }: { id: string }) {
  switch (id) {
    case 'conversations':
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="9" y="2.5" width="6" height="11" rx="3" fill="currentColor" stroke="none" />
          <path d="M5 10.5A7 7 0 0 0 19 10.5" />
          <path d="M12 17.5V21M8.5 21H15.5" />
        </svg>
      );
    case 'perspectives':
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
          <circle cx="12" cy="8.5" r="2.8" />
          <path d="M7.5 18.5C7.5 15.7 9.5 13.8 12 13.8C14.5 13.8 16.5 15.7 16.5 18.5H7.5Z" />
          <circle cx="6.2" cy="10" r="2.1" opacity="0.85" />
          <path d="M2.8 18.5C2.8 16.3 4.2 14.8 6.2 14.8C6.9 14.8 7.5 15 8 15.3C7.2 16.2 6.8 17.3 6.8 18.5H2.8Z" opacity="0.85" />
          <circle cx="17.8" cy="10" r="2.1" opacity="0.85" />
          <path d="M21.2 18.5C21.2 16.3 19.8 14.8 17.8 14.8C17.1 14.8 16.5 15 16 15.3C16.8 16.2 17.2 17.3 17.2 18.5H21.2Z" opacity="0.85" />
        </svg>
      );
    case 'ideas':
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 17.5H15M9.8 20.5H14.2" />
          <path d="M8.5 14.5C7.1 13.3 6.3 11.7 6.3 9.9C6.3 6.7 8.9 4.2 12 4.2C15.1 4.2 17.7 6.7 17.7 9.9C17.7 11.7 16.9 13.3 15.5 14.5C14.8 15.1 14.4 15.8 14.3 16.6H9.7C9.6 15.8 9.2 15.1 8.5 14.5Z" />
          <path d="M12 1.8V2.5M4.5 5.2L5.3 5.8M19.5 5.2L18.7 5.8M3 10H4M20 10H21" />
        </svg>
      );
    case 'everywhere':
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 14V12A8 8 0 0 1 20 12V14" />
          <rect x="3" y="13" width="4" height="6.5" rx="2" fill="currentColor" stroke="none" />
          <rect x="17" y="13" width="4" height="6.5" rx="2" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return null;
  }
}
