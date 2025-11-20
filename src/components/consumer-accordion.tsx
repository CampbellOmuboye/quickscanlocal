"use client";

import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Flame } from "lucide-react";
import { H2MoleculeIcon } from "./icons/h2-molecule-icon";
import { NaturalGasProfile } from "./natural-gas-profile";
import { GrayHydrogenProfile } from "./gray-hydrogen-profile";
import { useLanguage } from "@/contexts/language-context";
import type { Consumer, ProfileType } from "./h2-consumers";

const translations = {
  en: {
    naturalGas: "Natural Gas",
    naturalGasDesc: "For industrial/residential gas usage.",
    grayHydrogen: "Gray Hydrogen",
    grayHydrogenDesc: "For industrial feedstock usage.",
    selectProfile: "Select a consumer profile",
  },
  nl: {
    naturalGas: "Aardgas",
    naturalGasDesc: "Voor industrieel/residentieel gasverbruik.",
    grayHydrogen: "Grijze Waterstof",
    grayHydrogenDesc: "Voor industrieel grondstofverbruik.",
    selectProfile: "Selecteer een verbruikersprofiel",
  },
};

interface ConsumerAccordionProps {
  consumer: Consumer;
  onProfileChange: (id: number, profile: ProfileType) => void;
  onNameChange: (id: number, name: string) => void;
}

export function ConsumerAccordion({ consumer, onProfileChange, onNameChange }: ConsumerAccordionProps) {
  const { language } = useLanguage();
  const t = translations[language];

  const renderProfile = () => {
    if (!consumer.profile) {
      return (
        <div className="text-center text-muted-foreground py-16">
          {t.selectProfile}
        </div>
      );
    }
    switch (consumer.profile) {
      case "Natural Gas":
        return <NaturalGasProfile consumerName={consumer.name} />;
      case "Gray Hydrogen":
        return <GrayHydrogenProfile consumerName={consumer.name} />;
      default:
        return null;
    }
  };

  return (
    <AccordionItem value={`consumer-${consumer.id}`} className="border-b-0">
      <Card className="shadow-sm">
        <AccordionTrigger className="p-6 hover:no-underline">
          <div className="w-full">
            <Label htmlFor={`consumer-name-${consumer.id}`} className="sr-only">Consumer Name</Label>
            <Input
              id={`consumer-name-${consumer.id}`}
              value={consumer.name}
              onChange={(e) => onNameChange(consumer.id, e.target.value)}
              onClick={(e) => e.stopPropagation()} // prevent accordion from toggling
              className="text-lg font-semibold border-0 shadow-none focus-visible:ring-0 p-0 h-auto"
            />
          </div>
        </AccordionTrigger>
        <AccordionContent className="p-6 pt-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            <Card
              className={cn(
                "cursor-pointer transition-all duration-300 transform hover:scale-105",
                consumer.profile === "Natural Gas"
                  ? "border-primary ring-2 ring-primary shadow-lg"
                  : "border-border hover:border-primary/50"
              )}
              onClick={() => onProfileChange(consumer.id, "Natural Gas")}
              role="radio"
              aria-checked={consumer.profile === "Natural Gas"}
              tabIndex={0}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-medium">
                  {t.naturalGas}
                </CardTitle>
                <Flame className="w-6 h-6 text-accent" />
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">
                  {t.naturalGasDesc}
                </p>
              </CardContent>
            </Card>

            <Card
              className={cn(
                "cursor-pointer transition-all duration-300 transform hover:scale-105",
                consumer.profile === "Gray Hydrogen"
                  ? "border-primary ring-2 ring-primary shadow-lg"
                  : "border-border hover:border-primary/50"
              )}
              onClick={() => onProfileChange(consumer.id, "Gray Hydrogen")}
              role="radio"
              aria-checked={consumer.profile === "Gray Hydrogen"}
              tabIndex={0}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-medium">
                  {t.grayHydrogen}
                </CardTitle>
                <H2MoleculeIcon className="w-6 h-6 text-accent" />
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">
                  {t.grayHydrogenDesc}
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="animate-in fade-in duration-500">
            {renderProfile()}
          </div>
        </AccordionContent>
      </Card>
    </AccordionItem>
  );
}
