import { useTranslations } from "next-intl";
import { DynamicIcon } from "./dynamic-icon";

export function MockDataBanner() {
  const t = useTranslations("common");

  return (
    <div className="flex items-center gap-2 rounded-md border border-dashed border-gold-400/60 bg-gold-50 px-3 py-2 text-xs text-gold-800 dark:border-gold-700/60 dark:bg-gold-900/15 dark:text-gold-300">
      <DynamicIcon name="FlaskConical" className="size-3.5 shrink-0" />
      <span>{t("mockDataNotice")}</span>
    </div>
  );
}
