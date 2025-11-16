"use client";

import { useLanguage } from "@/contexts/language-context";
import { Button } from "./ui/button";
import { ImpactHydrogenLogo } from "./icons/impact-hydrogen-logo";
import { Globe } from "lucide-react";

const titles = {
  en: "Hydrogen Hub Quickscan",
  nl: "Waterstof Hub Quickscan"
};

const buttonText = {
  en: "Change Language",
  nl: "Taal wijzigen"
}

export function PageHeader() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <header className="bg-background border-b-4 border-accent">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          <div className="flex items-center space-x-6">
            <h1 className="text-2xl font-bold text-foreground">{titles[language]}</h1>
          </div>
          <div className="flex items-center space-x-6">
            <ImpactHydrogenLogo />
            <Button onClick={toggleLanguage} variant="outline" className="font-bold">
              <Globe className="mr-2 h-4 w-4" />
              {buttonText[language]}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
