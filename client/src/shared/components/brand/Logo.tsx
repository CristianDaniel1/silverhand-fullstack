import type { Surface } from '../../interfaces/surface.interface';
import { cn } from '../../lib/cn';

interface LogoProps {
  /** Background the logo sits on: "dark" draws it in bone, "light" in ink. */
  surface?: Surface;
  className?: string;
}

/**
 * SilverHand wordmark: "Silver" over "Hand", each with its short underline, "Hand" in
 * ember. Drawn as SVG so it stays sharp at any size; `textLength` keeps the layout fixed
 * whatever the font metrics. Size it with a height class (the width follows).
 */
export const Logo = ({ surface = 'dark', className }: LogoProps) => {
  const isDark = surface === 'dark';

  return (
    <svg
      role="img"
      aria-label="SilverHand"
      viewBox="0 0 132 78"
      className={cn('h-12 w-auto', className)}
    >
      <g
        className="font-display"
        fontSize="34"
        fontWeight="700"
        letterSpacing="-0.5"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        <text
          x="0"
          y="30"
          textLength="92"
          lengthAdjust="spacingAndGlyphs"
          className={isDark ? 'fill-bone' : 'fill-ink'}
        >
          Silver
        </text>
        <text
          x="40"
          y="68"
          textLength="92"
          lengthAdjust="spacingAndGlyphs"
          className={isDark ? 'fill-ember' : 'fill-ember-deep'}
        >
          Hand
        </text>
      </g>
      <rect x="1" y="36" width="24" height="3.5" className={isDark ? 'fill-bone' : 'fill-ink'} />
      <rect
        x="98"
        y="74"
        width="34"
        height="3.5"
        className={isDark ? 'fill-ember' : 'fill-ember-deep'}
      />
    </svg>
  );
};
