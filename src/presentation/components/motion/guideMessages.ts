/**
 * Short hints shown beside the cursor. Add one only where it tells the visitor
 * something the element does not already say. Everywhere else the cursor shows
 * the name alone. The first matching selector wins.
 */
export const GUIDE_MESSAGES: ReadonlyArray<readonly [selector: string, message: string]> = [
  ['.card, .show__visual, .index__row, .next, .reel__item', 'View project'],
  ['.role[open] summary', 'Hide details'],
  ['.role summary', 'Show details'],
];
