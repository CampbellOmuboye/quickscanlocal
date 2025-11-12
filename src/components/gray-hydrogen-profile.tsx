"use client";

import { useLanguage } from "@/contexts/language-context";

const translations = {
    en: "Details for the Gray Hydrogen consumer profile will be available here in a future update.",
    nl: "Details voor het Grijze Waterstof consumentenprofiel zullen hier in een toekomstige update beschikbaar zijn."
}

export function GrayHydrogenProfile() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <div className="text-sm text-muted-foreground italic text-center py-16">
      {t}
    </div>
  );
}
