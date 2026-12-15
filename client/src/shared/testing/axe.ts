import axe from 'axe-core';

/**
 * Accessibility violations found by axe in a rendered tree.
 * Color contrast is skipped: jsdom does not compute styles (see scripts/check-contrast.ts).
 *
 * @param container - Element returned by Testing Library's render.
 */
export const findAxeViolations = async (container: Element) => {
  const results = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
  return results.violations.map((violation) => `${violation.id}: ${violation.help}`);
};
