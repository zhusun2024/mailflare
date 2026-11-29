/** This self-hosted build always enables Team mailbox sharing. */
export async function isTeamMailboxSharingEnabled(_db: import("@/db").AppDatabase): Promise<boolean> {
	return true;
}
