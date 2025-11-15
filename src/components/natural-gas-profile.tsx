"use client";

import { useState, useMemo, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { NG_LHV, CONVERSION_FACTOR } from "@/lib/constants";
import { useLanguage } from "@/contexts/language-context";

const translations = {
  en: {
    usage: "Usage",
    usageUnit: "Nm³/year",
    inEnergy: "in energy:",
    energyUnit: "MWh/year",
    replacementGoal: "Replacement Goal",
    replacementPlaceholder: "e.g. 50",
    heatUsageTitle: "Heat usage for space heating",
    heatUsageLabel: "Usage",
    heatTypeLabel: "Heat type",
    selectHeatType: "Select heat type",
  },
  nl: {
    usage: "Verbruik",
    usageUnit: "Nm³/jaar",
    inEnergy: "in energie:",
    energyUnit: "MWh/jaar",
    replacementGoal: "Vervangingsdoel",
    replacementPlaceholder: "bijv. 50",
    heatUsageTitle: "Warmteverbruik voor ruimteverwarming",
    heatUsageLabel: "Verbruik",
    heatTypeLabel: "Soort warmte",
    selectHeatType: "Selecteer warmtetype",
  }
}

interface NaturalGasProfileProps {
  consumerName: string;
}


export function NaturalGasProfile({ consumerName }: NaturalGasProfileProps) {
  const [usage, setUsage] = useState<number | string>(2000000);
  const [replacementGoal, setReplacementGoal] = useState<number | string>("");
  const [heatUsage, setHeatUsage] = useState<number | string>(1800);
  const [heatType, setHeatType] = useState("LT");

  const { language } = useLanguage();
  const t = translations[language];

  const numericUsage = Number(usage);

  const energyEquivalent = useMemo(() => {
    if (isNaN(numericUsage) || numericUsage < 0) return 0;
    return (numericUsage * NG_LHV) / CONVERSION_FACTOR;
  }, [numericUsage]);

  useEffect(() => {
    const state = {
      page: 5,
      consumer_profile: "Natural Gas",
      consumer_name: consumerName,
      usage_nm3_per_year: numericUsage,
      energy_mwh_per_year: energyEquivalent,
      replacement_goal_percent: replacementGoal === "" ? null : Number(replacementGoal),
      heat_usage_mwh_per_year: Number(heatUsage),
      heat_type: heatType,
    };
    // This console log demonstrates the state output as requested.
    console.log(`State for ${consumerName}:`, JSON.stringify(state, null, 2));
  }, [consumerName, numericUsage, energyEquivalent, replacementGoal, heatUsage, heatType]);

  return (
    <div className="space-y-6 text-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor={`usage-${consumerName}`}>{t.usage}</Label>
          <div className="relative">
            <Input
              id={`usage-${consumerName}`}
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
        <div className="space-y-2 md:pt-7">
           <div className="p-4 bg-muted/50 rounded-md border h-10 flex items-center justify-center">
              <p className="font-medium text-center">
                {t.inEnergy} <span className="text-primary font-bold">{energyEquivalent.toLocaleString("en-US", { maximumFractionDigits: 0 })}</span> {t.energyUnit}
              </p>
          </div>
        </div>
      </div>

      <div className="space-y-2">
          <Label htmlFor={`replacement-goal-${consumerName}`}>{t.replacementGoal}</Label>
          <div className="relative">
            <Input
              id={`replacement-goal-${consumerName}`}
              type="number"
              value={replacementGoal}
              onChange={(e) => setReplacementGoal(e.target.value)}
              placeholder={t.replacementPlaceholder}
              className="pr-10"
            />
            <span className="absolute inset-y-0 right-3 flex items-center text-muted-foreground">
              %
            </span>
          </div>
      </div>

      <div className="space-y-4 pt-4 border-t">
        <h3 className="font-semibold text-base">{t.heatUsageTitle}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor={`heat-usage-${consumerName}`}>{t.heatUsageLabel}</Label>
            <div className="relative">
              <Input
                id={`heat-usage-${consumerName}`}
                type="number"
                value={heatUsage}
                onChange={(e) => setHeatUsage(e.target.value)}
                className="pr-24"
              />
              <span className="absolute inset-y-0 right-3 flex items-center text-muted-foreground text-xs">
                {t.energyUnit}
              </span>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor={`heat-type-${consumerName}`}>{t.heatTypeLabel}</Label>
            <Select value={heatType} onValueChange={setHeatType}>
              <SelectTrigger id={`heat-type-${consumerName}`}>
                <SelectValue placeholder={t.selectHeatType} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ZLT">ZLT: 15–30°C</SelectItem>
                <SelectItem value="LT">LT: 35–55°C</SelectItem>
                <SelectItem value="MT">MT: 55–70°C</SelectItem>
                <SelectItem value="HT">HT: 70–120°C</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </div>
  );
}
