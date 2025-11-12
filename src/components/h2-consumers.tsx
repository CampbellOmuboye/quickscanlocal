"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { NaturalGasProfile } from "./natural-gas-profile";
import { GrayHydrogenProfile } from "./gray-hydrogen-profile";
import { H2MoleculeIcon } from "./icons/h2-molecule-icon";
import { Flame } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";

type ProfileType = "Natural Gas" | "Gray Hydrogen";

const translations = {
  en: {
    title: "Hydrogen Consumers",
    subtitle: "Select your consumer profile and enter or adjust basic energy usage data.",
    naturalGas: "Natural Gas",
    naturalGasDesc: "For industrial/residential gas usage.",
    grayHydrogen: "Gray Hydrogen",
    grayHydrogenDesc: "For industrial feedstock usage.",
  },
  nl: {
    title: "Waterstofverbruikers",
    subtitle: "Selecteer uw verbruikersprofiel en voer basisgegevens over energieverbruik in of pas deze aan.",
    naturalGas: "Aardgas",
    naturalGasDesc: "Voor industrieel/residentieel gasverbruik.",
    grayHydrogen: "Grijze Waterstof",
    grayHydrogenDesc: "Voor industrieel grondstofverbruik.",
  }
}

export function H2Consumers() {
  const [selectedProfile, setSelectedProfile] = useState<ProfileType>("Natural Gas");
  const { language } = useLanguage();
  const t = translations[language];

  const renderProfile = () => {
    switch(selectedProfile) {
      case "Natural Gas":
        return <NaturalGasProfile />;
      case "Gray Hydrogen":
        return <GrayHydrogenProfile />;
      default:
        return null;
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">
          {t.title}
        </h2>
        <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
          {t.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
        <Card
          className={cn(
            "cursor-pointer transition-all duration-300 transform hover:scale-105",
            selectedProfile === "Natural Gas"
              ? "border-primary ring-2 ring-primary shadow-lg"
              : "border-border hover:border-primary/50"
          )}
          onClick={() => setSelectedProfile("Natural Gas")}
          role="radio"
          aria-checked={selectedProfile === "Natural Gas"}
          tabIndex={0}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-base font-medium">{t.naturalGas}</CardTitle>
            <Flame className="w-6 h-6 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">{t.naturalGasDesc}</p>
          </CardContent>
        </Card>
        
        <Card
          className={cn(
            "cursor-pointer transition-all duration-300 transform hover:scale-105",
            selectedProfile === "Gray Hydrogen"
              ? "border-primary ring-2 ring-primary shadow-lg"
              : "border-border hover:border-primary/50"
          )}
          onClick={() => setSelectedProfile("Gray Hydrogen")}
          role="radio"
          aria-checked={selectedProfile === "Gray Hydrogen"}
          tabIndex={0}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-base font-medium">{t.grayHydrogen}</CardTitle>
            <H2MoleculeIcon className="w-6 h-6 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">{t.grayHydrogenDesc}</p>
          </CardContent>
        </Card>
      </div>

      <Card className="p-6 sm:p-8 shadow-sm">
        <div className="animate-in fade-in duration-500">
         {renderProfile()}
        </div>
      </Card>
    </div>
  );
}
