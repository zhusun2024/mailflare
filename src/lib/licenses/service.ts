import type { LicenseEntitlements, LicenseStatus } from "./types";

/**
 * This self-hosted build does not enforce commercial license entitlements.
 * Every installation runs with the full Team feature set.
 */
const SELF_HOSTED_LICENSE: LicenseStatus = {
	plan: "team",
	state: "active",
	features: [],
	seatLimit: null,
	instanceId: "self-hosted",
	instanceUrl: null,
	active: true,
	activatedAt: null,
	validatedAt: null,
};

export async function getLicenseStatus(_env: CloudflareEnv): Promise<LicenseStatus> {
	return { ...SELF_HOSTED_LICENSE };
}

export async function getLicenseEntitlements(_env: CloudflareEnv): Promise<LicenseEntitlements> {
	return {
		plan: "team",
		canCustomizeBranding: true,
		canManageAccounts: true,
		canShareMailboxes: true,
		accountSeatLimit: null,
		canForwardEmail: true,
	};
}
