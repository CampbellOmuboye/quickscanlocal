"use client";

import { useLanguage } from "@/contexts/language-context";
import { Button } from "./ui/button";

const titles = {
  en: "Hydrogen Hub Quickscan",
  nl: "Waterstof Hub Quickscan"
};

export function PageHeader() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <header className="bg-ribbon-blue text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-4">
            <div className="w-24 h-12 bg-white/95 flex items-center justify-center rounded-sm p-1">
              <span className="text-ribbon-blue font-extrabold text-sm tracking-wider">
                RVO
              </span>
            </div>
            <h1 className="text-2xl font-semibold">{titles[language]}</h1>
          </div>
          <Button onClick={toggleLanguage} variant="ghost" className="text-white hover:bg-white/10 hover:text-white">
            {language === 'en' ? 'NL' : 'EN'}
          </Button>
        </div>
      </div>
    </header>
  );
}
