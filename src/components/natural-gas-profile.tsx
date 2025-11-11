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

export function NaturalGasProfile() {
  const [consumerName, setConsumerName] = useState("Consumer 1");
  const [usage, setUsage] = useState<number | string>(2000000);
  const [replacementGoal, setReplacementGoal] = useState<number | string>("");
  const [heatUsage, setHeatUsage] = useState<number | string>(1800);
  const [heatType, setHeatType] = useState("LT");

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
    console.log("Updated State:", JSON.stringify(state, null, 2));
  }, [consumerName, numericUsage, energyEquivalent, replacementGoal, heatUsage, heatType]);

  return (
    <div className="space-y-6 text-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="consumer-name">Consumer Name</Label>
          <Input
            id="consumer-name"
            value={consumerName}
            onChange={(e) => setConsumerName(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="usage">Usage</Label>
          <div className="relative">
            <Input
              id="usage"
              type="number"
              value={usage}
              onChange={(e) => setUsage(e.target.value)}
              className="pr-24"
            />
            <span className="absolute inset-y-0 right-3 flex items-center text-muted-foreground text-xs">
              Nm³/year
            </span>
          </div>
        </div>
      </div>
      
      <div className="p-4 bg-muted/50 rounded-md border">
          <p className="font-medium text-center">
            in energy: <span className="text-primary font-bold">{energyEquivalent.toLocaleString("en-US", { maximumFractionDigits: 0 })}</span> MWh/year
          </p>
      </div>

      <div className="space-y-2">
          <Label htmlFor="replacement-goal">Replacement Goal</Label>
          <div className="relative">
            <Input
              id="replacement-goal"
              type="number"
              value={replacementGoal}
              onChange={(e) => setReplacementGoal(e.target.value)}
              placeholder="e.g. 50"
              className="pr-10"
            />
            <span className="absolute inset-y-0 right-3 flex items-center text-muted-foreground">
              %
            </span>
          </div>
      </div>

      <div className="space-y-4 pt-4 border-t">
        <h3 className="font-semibold text-base">Heat usage for space heating</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="heat-usage">Usage</Label>
            <div className="relative">
              <Input
                id="heat-usage"
                type="number"
                value={heatUsage}
                onChange={(e) => setHeatUsage(e.target.value)}
                className="pr-24"
              />
              <span className="absolute inset-y-0 right-3 flex items-center text-muted-foreground text-xs">
                MWh/year
              </span>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="heat-type">Heat type</Label>
            <Select value={heatType} onValueChange={setHeatType}>
              <SelectTrigger id="heat-type">
                <SelectValue placeholder="Select heat type" />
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
