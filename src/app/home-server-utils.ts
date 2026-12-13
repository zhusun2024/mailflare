import { cache } from "react";
import { headers } from "next/headers";
import { getBranding } from "@/lib/branding/service";
import { getEnv } from "@/lib/cloudflare";
import { DEFAULT_BRANDING } from "@/components/branding-provider-utils";
import { isValidHostname, normalizeHostname } from "@/lib/domains/utils";

const EXCLUDED_EXAMPLE_HOST = /(?:^|\.)(?:vercel\.app|workers\.dev|pages\.dev|local|localhost|internal|test|invalid)$/;

function getExampleHostname(url: string): string | undefined {
	try {
		const { hostname, protocol, username, password } = new URL(url);
		const domain = normalizeHostname(hostname);
		return protocol === "https:" && !username && !password &&
			isValidHostname(domain) && !EXCLUDED_EXAMPLE_HOST.test(domain) ? domain : undefined;
	} catch {
		return undefined;
	}
}

export async function getHomeExampleDomain(): Promise<string> {
	try {
		const appUrl = getEnv().APP_URL;
		const configured = appUrl && getExampleHostname(appUrl);
		if (configured) return configured;
	} catch {
		// The public homepage also renders before the deployment is set up.
	}
	const host = (await headers()).get("host");
	return (host && !/[\s/@?#\\]/.test(host) && getExampleHostname(`https://${host}`)) || "example.com";
}

export const getHomeBranding = cache(async () => {
	try {
		return await getBranding(getEnv());
	} catch {
		return DEFAULT_BRANDING;
	}
});
