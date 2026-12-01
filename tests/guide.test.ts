import { describe, expect, it } from 'vitest';
import { GUIDE_MESSAGES } from '../src/presentation/components/motion/guideMessages';

describe('cursor hints', () => {
  it('are short labels, not sentences', () => {
    for (const [selector, message] of GUIDE_MESSAGES) {
      expect(selector.length).toBeGreaterThan(0);
      expect(message.split(' ').length).toBeLessThanOrEqual(3);
      expect(message).not.toMatch(/[.!?,]/);
    }
  });

  it('checks the open state of a role before the closed one', () => {
    const selectors = GUIDE_MESSAGES.map(([selector]) => selector);
    expect(selectors.indexOf('.role[open] summary')).toBeLessThan(selectors.indexOf('.role summary'));
  });
});
