import { CheckCircle2 } from "@/components/icons";
import { getServerTranslator } from "@/lib/i18n/server";
import {
  Card,
  CardContent,
  CardTitle,
} from "@/design-system";

export default async function LicensesPage() {
  const t = await getServerTranslator();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-medium text-fg">{t("licenses.title")}</h1>
      </div>
      <Card className="rounded-3xl border-0 bg-surface px-6">
        <CardContent className="flex items-start gap-4 py-6">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-success-tint text-success-accent">
            <CheckCircle2 className="h-6 w-6" />
          </span>
          <div className="min-w-0 flex-1">
            <CardTitle>{t("licenses.activated")}</CardTitle>
            <p className="mt-2 text-sm leading-6 text-fg-body">
              {t("licenses.activatedBody", { plan: "Team" })}
            </p>
            <p className="mt-1 text-sm text-fg-muted">{t("licenses.seatsUnlimited")}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
