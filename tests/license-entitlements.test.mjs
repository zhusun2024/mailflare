import assert from "node:assert/strict";
import test, { after } from "node:test";
import { loadFixture } from "./helpers/fixtures.mjs";

const fixture = await loadFixture({
	name: "license-entitlements",
	entryPoint: "src/lib/licenses/service.ts",
	mocks: {},
});
after(() => fixture.dispose());
const { getLicenseEntitlements, getLicenseStatus } = await fixture.import();

test("self-hosted installations default to Team with every feature enabled", async () => {
	assert.deepEqual(await getLicenseEntitlements({}), {
		plan: "team",
		canCustomizeBranding: true,
		canManageAccounts: true,
		canShareMailboxes: true,
		accountSeatLimit: null,
		canForwardEmail: true,
	});
});

test("license status reports an active Team license without external activation", async () => {
	const status = await getLicenseStatus({});
	assert.equal(status.plan, "team");
	assert.equal(status.state, "active");
	assert.equal(status.active, true);
	assert.equal(status.seatLimit, null);
	assert.equal(status.instanceId, "self-hosted");
	assert.equal(status.activatedAt, null);
});
