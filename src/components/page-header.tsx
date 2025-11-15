"use client";

import { useLanguage } from "@/contexts/language-context";
import { Button } from "./ui/button";
import { ImpactHydrogenLogo } from "./icons/impact-hydrogen-logo";

const titles = {
  en: "Hydrogen Hub Quickscan",
  nl: "Waterstof Hub Quickscan"
};

export function PageHeader() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <header className="bg-white text-gray-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-8">
            <h1 className="text-2xl font-semibold">{titles[language]}</h1>
            <ImpactHydrogenLogo />
          </div>
          <Button onClick={toggleLanguage} variant="ghost" className="text-gray-600 hover:bg-gray-100">
            {language === 'en' ? 'NL' : 'EN'}
          </Button>
        </div>
      </div>
    </header>
  );
}
