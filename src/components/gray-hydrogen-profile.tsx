
"use client";

import { useState, useEffect, useMemo } from "react";
import { useLanguage } from "@/contexts/language-context";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ASSUMPTIONS } from "@/lib/constants";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const translations = {
    en: {
        yearUsage: "Year usage",
        usageUnit: "Nm³/year",
        replacementGoal: "Replacement Goal",
        replacementGoalDesc: "of gray hydrogen replaced by green hydrogen",
        calculatedNeeds: "Calculated Needs",
        hydrogen: "Hydrogen",
        greenHydrogen: "Green Hydrogen",
        yearlyUsage: "Yearly Usage",
        tonYear: "ton/year",
        byVolume: "By volume",
        grayHydrogen: "Gray Hydrogen",
        inKgYear: "in kg/year",
        nm3Year: "Nm³/year",
    },
    nl: {
        yearUsage: "Jaarlijks verbruik",
        usageUnit: "Nm³/jaar",
        replacementGoal: "Vervangingsdoel",
        replacementGoalDesc: "van grijze waterstof vervangen door groene waterstof",
        calculatedNeeds: "Berekende Behoeften",
        hydrogen: "Waterstof",
        greenHydrogen: "Groene Waterstof",
        yearlyUsage: "Jaarlijks Verbruik",
        tonYear: "ton/jaar",
        byVolume: "Per volume",
        grayHydrogen: "Grijze Waterstof",
        inKgYear: "in kg/jaar",
        nm3Year: "Nm³/jaar",
    }
}

interface GrayHydrogenProfileProps {
  consumerName: string;
}

export function GrayHydrogenProfile({ consumerName }: GrayHydrogenProfileProps) {
  const { language } = useLanguage();
  const t = translations[language];

  const [usage, setUsage] = useState<number | string>(400000);
  const [replacementGoal, setReplacementGoal] = useState<number | string>(70);

  const numericUsage = Number(usage) || 0;
  const numericReplacementGoal = Number(replacementGoal) || 0;

  const calculatedNeeds = useMemo(() => {
    // This is the volume of green hydrogen needed to meet the replacement goal.
    const greenHydrogenDemandNm3 = numericUsage * (numericReplacementGoal / 100);
    
    // Green Hydrogen Calculations
    const h2YearlyUsageKg = greenHydrogenDemandNm3 * ASSUMPTIONS.CHEMICAL_PROPERTIES.HYDROGEN.DENSITY_1_BAR_KG_PER_NM3;
    const h2YearlyUsageTon = h2YearlyUsageKg / 1000;
    
    // Gray Hydrogen Calculations
    const grayH2RemainingNm3 = numericUsage * (1 - (numericReplacementGoal / 100));
    const grayH2RemainingKg = grayH2RemainingNm3 * ASSUMPTIONS.CHEMICAL_PROPERTIES.HYDROGEN.DENSITY_1_BAR_KG_PER_NM3;

    return {
      hydrogen: {
        yearlyUsage: h2YearlyUsageTon,
        byVolume: greenHydrogenDemandNm3,
      },
      grayHydrogen: {
        yearlyUsage: grayH2RemainingNm3,
        inKgYear: grayH2RemainingKg,
      }
    };
  }, [numericUsage, numericReplacementGoal]);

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

       <div className="space-y-4 pt-4 border-t">
        <h3 className="font-semibold text-base">{t.calculatedNeeds}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Green Hydrogen Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{t.greenHydrogen}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>{t.yearlyUsage}:</span>
                <span className="font-medium">{calculatedNeeds.hydrogen.yearlyUsage.toFixed(0)} {t.tonYear}</span>
              </div>
              <div className="flex justify-between">
                <span>{t.byVolume}:</span>
                <span className="font-medium">{calculatedNeeds.hydrogen.byVolume.toLocaleString('en-US', {maximumFractionDigits: 0})} Nm³</span>
              </div>
            </CardContent>
          </Card>

          {/* Gray Hydrogen Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{t.grayHydrogen}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>{t.yearlyUsage}:</span>
                <span className="font-medium">{calculatedNeeds.grayHydrogen.yearlyUsage.toLocaleString('en-US', {maximumFractionDigits: 0})} {t.nm3Year}</span>
              </div>
              <div className="flex justify-between">
                <span>{t.inKgYear}:</span>
                <span className="font-medium">{calculatedNeeds.grayHydrogen.inKgYear.toLocaleString('en-US', {maximumFractionDigits: 0})} kg/year</span>
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}
