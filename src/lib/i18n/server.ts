import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cookies } from "next/headers";
import { getEnv } from "@/lib/cloudflare";
import { isVercelRuntime } from "@/lib/runtime";
import { LOCALE_COOKIE, createTranslator, loadMessages, resolveLocale } from "./utils";
import type { Locale, Messages } from "./types";

/** Use the visitor's language when set, then the installation default. */
export async function getRequestLocale() {
	const preference = (await cookies()).get(LOCALE_COOKIE)?.value;
	const installationDefault = resolveLocale(process.env.MAILFLARE_DEFAULT_LOCALE);
	return resolveLocale(preference, installationDefault);
}

/** Read the catalog locally on Vercel or through the assets binding on other runtimes. */
export async function loadServerMessages(locale: Locale): Promise<Partial<Messages> | undefined> {
	try {
		return await loadMessages(locale, async (path) => {
			// Vercel traces the catalogs into the function, including on protected deployments.
			if (isVercelRuntime()) return new Response(await readFile(join(process.cwd(), "public", path), "utf8"));
			return getEnv().ASSETS.fetch(new URL(path, "https://mailflare.local"));
		});
	} catch (error) {
		console.warn(`Falling back to English: ${error instanceof Error ? error.message : error}`);
		return undefined;
	}
}

// For server components and route handlers; client components use `useLanguage()`.
export async function getServerTranslator() {
	const locale = await getRequestLocale();
	return createTranslator(locale, await loadServerMessages(locale));
}
