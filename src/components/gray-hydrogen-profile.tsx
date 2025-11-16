"use client";

import { useState } from "react";
import { useLanguage } from "@/contexts/language-context";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const translations = {
    en: {
        yearUsage: "Year usage",
        usageUnit: "Nm³/year",
        replacementGoal: "Replacement Goal",
        replacementGoalDesc: "of natural gas replaced by hydrogen"
    },
    nl: {
        yearUsage: "Jaarlijks verbruik",
        usageUnit: "Nm³/jaar",
        replacementGoal: "Vervangingsdoel",
        replacementGoalDesc: "van aardgas vervangen door waterstof"
    }
}

export function GrayHydrogenProfile() {
  const { language } = useLanguage();
  const t = translations[language];

  const [usage, setUsage] = useState<number | string>(400000);
  const [replacementGoal, setReplacementGoal] = useState<number | string>(20);

  return (
    <div className="space-y-6 text-sm">
      <div className="space-y-2">
        <Label htmlFor="gray-h2-usage">{t.yearUsage}</Label>
        <div className="relative">
          <Input
            id="gray-h2-usage"
            type="number"
            value={usage}
            onChange={(e) => setUsage(e.target.value)}
            className="pr-24"
          />
          <span className="absolute inset-y-0 right-3 flex items-center text-muted-foreground text-xs">
            {t.usageUnit}
          </span>
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="gray-h2-replacement-goal">{t.replacementGoal}</Label>
        <div className="relative">
          <Input
            id="gray-h2-replacement-goal"
            type="number"
            value={replacementGoal}
            onChange={(e) => setReplacementGoal(e.target.value)}
            className="pr-10"
          />
          <span className="absolute inset-y-0 right-3 flex items-center text-muted-foreground">
            %
          </span>
        </div>
        <p className="text-xs text-muted-foreground">{t.replacementGoalDesc}</p>
      </div>
    </div>
  );
}
