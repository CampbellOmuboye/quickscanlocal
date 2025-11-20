"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/language-context";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const translations = {
    en: {
        yearUsage: "Year usage",
        usageUnit: "Nm³/year",
        replacementGoal: "Replacement Goal",
        replacementGoalDesc: "of gray hydrogen replaced by green hydrogen"
    },
    nl: {
        yearUsage: "Jaarlijks verbruik",
        usageUnit: "Nm³/jaar",
        replacementGoal: "Vervangingsdoel",
        replacementGoalDesc: "van grijze waterstof vervangen door groene waterstof"
    }
}

interface GrayHydrogenProfileProps {
  consumerName: string;
}

export function GrayHydrogenProfile({ consumerName }: GrayHydrogenProfileProps) {
  const { language } = useLanguage();
  const t = translations[language];

  const [usage, setUsage] = useState<number | string>(400000);
  const [replacementGoal, setReplacementGoal] = useState<number | string>(20);

  useEffect(() => {
    const state = {
      page: 1,
      consumer_profile: "Gray Hydrogen",
      consumer_name: consumerName,
      usage_nm3_per_year: Number(usage),
      replacement_goal_percent: Number(replacementGoal),
    };
    // This console log demonstrates the state output as requested.
    console.log(`State for ${consumerName}:`, JSON.stringify(state, null, 2));
  }, [consumerName, usage, replacementGoal]);


  return (
    <div className="space-y-6 text-sm">
      <div className="space-y-2">
        <Label htmlFor={`gray-h2-usage-${consumerName}`}>{t.yearUsage}</Label>
        <div className="relative">
          <Input
            id={`gray-h2-usage-${consumerName}`}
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
        <Label htmlFor={`gray-h2-replacement-goal-${consumerName}`}>{t.replacementGoal}</Label>
        <div className="relative">
          <Input
            id={`gray-h2-replacement-goal-${consumerName}`}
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
