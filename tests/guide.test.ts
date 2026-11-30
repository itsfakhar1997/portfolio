import { describe, expect, it } from 'vitest';
import { GUIDE_MESSAGES } from '../src/presentation/components/motion/guideMessages';

describe('companion cursor messages', () => {
  it('has a short, non-empty message for every target', () => {
    for (const [selector, message] of GUIDE_MESSAGES) {
      expect(selector.length).toBeGreaterThan(0);
      expect(message.length).toBeGreaterThan(0);
      expect(message.length).toBeLessThanOrEqual(45);
    }
  });

  it('lists specific targets before the section that contains them', () => {
    const order = (selector: string) => GUIDE_MESSAGES.findIndex(([s]) => s.includes(selector));
    expect(order('.skill--ux')).toBeLessThan(order('#skills'));
    expect(order('.role summary')).toBeLessThan(order('#experience'));
    expect(order('.contact__links')).toBeLessThan(order('#contact'));
  });
});
