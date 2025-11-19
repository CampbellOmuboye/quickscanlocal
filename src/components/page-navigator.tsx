"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { useLanguage } from "@/contexts/language-context";

const pages = {
  en: [
    { no: 1, name: "H2 consumer profile" },
    { no: 2, name: "Calculations: Technology and Assets" },
    { no: 3, name: "Calculations: Costs and Subsidy" },
    { no: 4, name: "Social and Environmental Impact" },
    { no: 5, name: "Quickscan Scenario Overview" },
  ],
  nl: [
    { no: 1, name: "H2-verbruikersprofiel" },
    { no: 2, name: "Berekeningen: Technologie en Activa" },
    { no: 3, name: "Berekeningen: Kosten en Subsidie" },
    { no: 4, name: "Sociale en Milieu-impact" },
    { no: 5, name: "Quickscan Scenario Overzicht" },
  ]
};

export function PageNavigator({ currentPage = 1 }: { currentPage?: number }) {
  const { language } = useLanguage();
  const currentPages = pages[language];

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center items-center h-24">
          <div className="flex items-start space-x-1 sm:space-x-2" role="navigation" aria-label="Quickscan Pages">
            {currentPages.map((page, index) => (
              <div key={page.no} className="flex items-center">
                <div className="flex flex-col items-center text-center w-auto min-w-24">
                  <Link
                    href="#"
                    className={cn(
                      "flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                      currentPage === page.no
                        ? "bg-primary text-primary-foreground scale-110 shadow-lg"
                        : "bg-gray-200 text-gray-500 hover:bg-primary/20 hover:text-foreground"
                    )}
                    aria-current={currentPage === page.no ? "page" : undefined}
                    aria-label={`Go to page ${page.no}: ${page.name}`}
                  >
                    {page.no}
                  </Link>
                  <span className={cn(
                    "mt-2 text-xs font-medium w-full",
                    currentPage === page.no ? 'text-primary' : 'text-gray-500'
                  )}>
                    {page.name}
                  </span>
                </div>
                {index < currentPages.length - 1 && (
                  <div className="hidden sm:block w-4 md:w-6 h-0.5 bg-gray-200 self-start mt-4 mx-1 md:mx-2"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
