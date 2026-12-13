import assert from "node:assert/strict";
import test, { after } from "node:test";
import { loadFixture } from "./helpers/fixtures.mjs";

const fixture = await loadFixture({
	name: "home-example-domain",
	entryPoint: "src/app/home-server-utils.ts",
	mocks: {
		"next/headers": `export async function headers() {
			return new Headers(globalThis.testHomeHost ? { host: globalThis.testHomeHost } : {});
		}`,
		"@/lib/cloudflare": `export function getEnv() {
			if (globalThis.testHomeAppUrl instanceof Error) throw globalThis.testHomeAppUrl;
			return { APP_URL: globalThis.testHomeAppUrl };
		}`,
		"@/lib/branding/service": "export async function getBranding() { return {}; }",
		"@/components/branding-provider-utils": "export const DEFAULT_BRANDING = {};",
	},
});
after(() => {
	delete globalThis.testHomeHost;
	delete globalThis.testHomeAppUrl;
	fixture.dispose();
});

const { getHomeExampleDomain } = await fixture.import();

test("homepage examples prefer the configured public deployment hostname", async () => {
	globalThis.testHomeAppUrl = "https://Mail.Example.NET:8443/path";
	globalThis.testHomeHost = "alias.example.org";
	assert.equal(await getHomeExampleDomain(), "mail.example.net");
});

test("a request hostname can supply the deployment domain before setup", async () => {
	globalThis.testHomeAppUrl = new Error("Missing deployment configuration");
	globalThis.testHomeHost = "Mail.Example.ORG:8443";
	assert.equal(await getHomeExampleDomain(), "mail.example.org");
});

test("platform, local and malformed hosts use a neutral example domain", async () => {
	globalThis.testHomeAppUrl = "https://preview.vercel.app";
	for (const host of ["worker.team.workers.dev", "preview.pages.dev", "localhost:3000", "127.0.0.1", "mail.local", "bad.example/path", undefined]) {
		globalThis.testHomeHost = host;
		assert.equal(await getHomeExampleDomain(), "example.com", host);
	}
});
