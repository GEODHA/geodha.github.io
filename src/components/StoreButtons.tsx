// Store download buttons for the GEODHA mobile app (Android + iOS).
// Street-poster style: black tiles, ink outline, hard offset shadow.
// Single source of truth for store URLs: src/config/appLinks.ts.
// TODO(redesign): swap for official Google Play / App Store badge assets.

import androidIcon from '@/assets/icons/android-play.svg';
import { PLAY_STORE_URL, IOS_APP_URL } from '@/config/appLinks';
import { trackEvent } from '@/lib/analytics';
import { useI18n } from '@/i18n';

// Solid Apple logo (filled), used in place of lucide's outline icon.
const AppleLogo = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 384 512" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
  </svg>
);

interface StoreButtonsProps {
  /** GA event context, e.g. "hero", "footer", "report_page". */
  placement: string;
  /** 'xs' = mini pills (top strip); 'sm' = compact tiles (footer); 'md' = default. */
  size?: 'xs' | 'sm' | 'md';
  className?: string;
}

function open(url: string, store: 'play' | 'ios', placement: string) {
  trackEvent('store_click', { store, placement });
  window.open(url, '_blank', 'noopener,noreferrer');
}

const StoreButtons = ({ placement, size = 'md', className = '' }: StoreButtonsProps) => {
  const { t } = useI18n();

  if (size === 'xs') {
    const pillCls =
      'inline-flex items-center gap-1.5 rounded-full bg-ink text-white ' +
      'px-3 py-1 text-[11px] sm:text-xs font-extrabold border-2 border-ink ' +
      'transition-transform active:translate-x-[1px] active:translate-y-[1px]';
    const pillShadow = { boxShadow: '2px 2px 0 rgba(22,22,20,0.35)' };
    return (
      <div className={`flex flex-row flex-wrap items-center justify-center gap-2 ${className}`}>
        <button
          className={pillCls}
          style={pillShadow}
          onClick={() => open(PLAY_STORE_URL, 'play', placement)}
          aria-label={t.common.playStore}
        >
          <img src={androidIcon} alt="" className="h-3.5 w-3.5" />
          {t.landing.bannerGooglePlay}
        </button>
        <button
          className={pillCls}
          style={pillShadow}
          onClick={() => open(IOS_APP_URL, 'ios', placement)}
          aria-label={t.common.iosApp}
        >
          <AppleLogo className="h-3.5 w-3.5" />
          {t.landing.bannerAppStore}
        </button>
      </div>
    );
  }

  const tileCls =
    'flex-1 sm:flex-none inline-flex items-center justify-center rounded-2xl ' +
    'bg-ink text-white font-extrabold border-[3px] border-ink ' +
    'transition-transform active:translate-x-[2px] active:translate-y-[2px] ' +
    (size === 'sm' ? 'gap-2 px-4 py-2 text-xs' : 'gap-2.5 px-6 py-3.5 text-sm');
  return (
    <div className={`flex ${size === 'sm' ? 'flex-row flex-wrap gap-2.5' : 'flex-col sm:flex-row gap-4'} ${className}`}>
      <button
        className={tileCls}
        style={{ boxShadow: size === 'sm' ? '3px 3px 0 rgba(22,22,20,0.35)' : '4px 4px 0 rgba(22,22,20,0.35)' }}
        onClick={() => open(PLAY_STORE_URL, 'play', placement)}
        aria-label={t.common.playStore}
      >
        <img src={androidIcon} alt="" className={size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} />
        {t.common.playStore}
      </button>
      <button
        className={tileCls}
        style={{ boxShadow: size === 'sm' ? '3px 3px 0 rgba(22,22,20,0.35)' : '4px 4px 0 rgba(22,22,20,0.35)' }}
        onClick={() => open(IOS_APP_URL, 'ios', placement)}
        aria-label={t.common.iosApp}
      >
        <AppleLogo className={size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} />
        {t.common.iosApp}
      </button>
    </div>
  );
};

export default StoreButtons;
