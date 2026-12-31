import { describe, expect, it } from 'vitest';
import { nextStep, stepFromHash } from '../../src/lib/steps.ts';

describe('walkthrough navigation', () => {
    it('matches only step anchors', () => {
        const ids = ['step-1', 'step-2', 'step-3'];
        expect(stepFromHash(ids, '#step-1')).toBe(0);
        expect(stepFromHash(ids, '#step-3')).toBe(2);
        expect(stepFromHash(ids, '#harnesses')).toBeUndefined();
        expect(stepFromHash(ids, '')).toBeUndefined();
    });

    it('advances to the next step and restarts after the last one', () => {
        expect(nextStep(0, 4)).toBe(1);
        expect(nextStep(3, 4)).toBe(4);
        expect(nextStep(4, 4)).toBe(0);
    });
});
