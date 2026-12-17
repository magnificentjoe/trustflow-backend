import { RateTier, RATE_LIMIT_TIERS, HIGH_REPUTATION_THRESHOLD } from './rate-tiers';

describe('rate-tiers', () => {
  describe('RateTier enum', () => {
    it('should have three tiers', () => {
      expect(RateTier.ANONYMOUS).toBeDefined();
      expect(RateTier.AUTHENTICATED).toBeDefined();
      expect(RateTier.HIGH_REPUTATION).toBeDefined();
    });

    it('tier constants have correct point values', () => {
      expect(RATE_LIMIT_TIERS[RateTier.ANONYMOUS].points).toBe(60);
      expect(RATE_LIMIT_TIERS[RateTier.AUTHENTICATED].points).toBe(300);
      expect(RATE_LIMIT_TIERS[RateTier.HIGH_REPUTATION].points).toBe(1000);
    });

    it('tier constants have correct duration', () => {
      expect(RATE_LIMIT_TIERS[RateTier.ANONYMOUS].duration).toBe(60);
      expect(RATE_LIMIT_TIERS[RateTier.AUTHENTICATED].duration).toBe(60);
      expect(RATE_LIMIT_TIERS[RateTier.HIGH_REPUTATION].duration).toBe(60);
    });
  });

  describe('HIGH_REPUTATION_THRESHOLD', () => {
    it('should be a positive number', () => {
      expect(HIGH_REPUTATION_THRESHOLD).toBeGreaterThan(0);
    });
  });
});

// The dynamic-tier-selection and setRateLimitHeaders() coverage that used to live in this
// file (#1040) relied on a `determineTier()` private method and a `RATE_TIER_CONFIGS` table
// that no longer exist — tier selection is now inlined into RateLimitGuard.canActivate(),
// and getTierConfig() reads RATE_LIMIT_TIERS directly (see rate-limit.guard.ts). That
// coverage already lives, correctly, in rate-limit.guard.spec.ts (including its own
// "tier config fallback for unmapped routes (#1040)" suite) and
// rate-limit.redis-integration.spec.ts, so it is not duplicated here.
