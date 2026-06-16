export const Logo = ({ size = 40, color = '#fff' }) => {
  const d = 15;
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      {[0, 45, 90, 135].map(deg => {
        const r = (deg * Math.PI) / 180;
        return (
          <line key={deg}
            x1={20 + Math.cos(r) * d} y1={20 + Math.sin(r) * d}
            x2={20 - Math.cos(r) * d} y2={20 - Math.sin(r) * d}
            stroke={color} strokeWidth="2.6" strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
};

export const BarChart = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="1"  y="14" width="4.5" height="9"  rx="1.2" fill="#FF6B00" opacity="0.55"/>
    <rect x="8"  y="8"  width="4.5" height="15" rx="1.2" fill="#FF6B00" opacity="0.78"/>
    <rect x="15" y="2"  width="4.5" height="21" rx="1.2" fill="#FF6B00"/>
  </svg>
);

const Icon = ({ d, size = 28, color = '#FF6B00', fill = false }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill ? color : 'none'}
    stroke={fill ? 'none' : color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

export const BoltIcon     = (p) => <Icon {...p} d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />;
export const ChartIcon    = (p) => <Icon {...p} d="M18 20V10M12 20V4M6 20v-6" />;
export const TargetIcon   = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>
  </svg>
);
export const ReportIcon   = (p) => <Icon {...p} d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H9 8" />;
export const LinkIcon     = (p) => <Icon {...p} d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71 M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />;
export const HeadsetIcon  = (p) => <Icon {...p} d="M3 18v-6a9 9 0 0 1 18 0v6 M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />;
export const PlayIcon     = (p) => <Icon {...p} d="M5 3l14 9-14 9V3z" fill="#FF6B00" />;
export const MenuIcon     = (p) => <Icon {...p} d="M3 12h18 M3 6h18 M3 18h18" color={p.color || '#fff'} />;
export const XIcon        = (p) => <Icon {...p} d="M18 6 6 18 M6 6l12 12" color={p.color || '#fff'} />;
export const ArrowIcon    = (p) => <Icon {...p} d="M19 12H5 M12 5l-7 7 7 7" color={p.color || '#FF6B00'} />;
export const CheckIcon    = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF6B00" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
export const QuoteIcon    = ({ opacity = 0.12 }) => (
  <svg width="48" height="36" viewBox="0 0 48 36" fill={`rgba(255,107,0,${opacity})`}>
    <path d="M0 36V22.8C0 10.2 7.2 3 21.6 0L24 4.2C17.4 5.4 13.2 9 12 15H21.6V36H0zm26.4 0V22.8C26.4 10.2 33.6 3 48 0l2.4 4.2c-6.6 1.2-10.8 4.8-12 10.8H48V36H26.4z"/>
  </svg>
);

export const TwitterIcon  = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
  </svg>
);
export const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);
export const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <rect x="2" y="2" width="20" height="20" rx="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);
