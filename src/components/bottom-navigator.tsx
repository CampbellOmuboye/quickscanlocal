"use client";

import { useLanguage } from "@/contexts/language-context";
import { Button } from "./ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const translations = {
  en: {
    previous: "Previous Page",
    next: "Next Page",
  },
  nl: {
    previous: "Vorige Pagina",
    next: "Volgende Pagina",
  },
};

const pages = {
  en: [
    { no: 1, name: "H2 consumer profile", path: "/" },
    { no: 2, name: "Calculations: Technology and Assets", path: "#" },
    { no: 3, name: "Calculations: Costs and Subsidy", path: "#" },
    { no: 4, name: "Social and Environmental Impact", path: "#" },
    { no: 5, name: "Quickscan Scenario Overview", path: "#" },
  ],
  nl: [
    { no: 1, name: "H2-verbruikersprofiel", path: "/" },
    { no: 2, name: "Berekeningen: Technologie en Activa", path: "#" },
    { no: 3, name: "Berekeningen: Kosten en Subsidie", path: "#" },
    { no: 4, name: "Sociale en Milieu-impact", path: "#" },
    { no: 5, name: "Quickscan Scenario Overzicht", path: "#" },
  ],
};

interface BottomNavigatorProps {
  currentPage: number;
}

export function BottomNavigator({ currentPage }: BottomNavigatorProps) {
  const { language } = useLanguage();
  const t = translations[language];
  const totalPages = pages[language].length;

  const prevPagePath = currentPage > 1 ? pages[language][currentPage - 2].path : "#";
  const nextPagePath = currentPage < totalPages ? pages[language][currentPage].path : "#";

  return (
    <div className="w-full max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between border-t pt-6">
        <Button asChild variant="outline" disabled={currentPage === 1}>
          <Link href={prevPagePath}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            {t.previous}
          </Link>
        </Button>
        <Button asChild variant="default" disabled={currentPage === totalPages}>
          <Link href={nextPagePath}>
            {t.next}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
