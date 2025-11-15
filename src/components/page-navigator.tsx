"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { useLanguage } from "@/contexts/language-context";

const pages = {
  en: [
    { no: 1, name: "Introduction" },
    { no: 2, name: "Energy Generation" },
    { no: 3, name: "Electrolysis" },
    { no: 4, name: "H₂ Storage" },
    { no: 5, name: "H₂ Consumers" },
    { no: 6, name: "Expenditures" },
    { no: 7, name: "Subsidies" },
    { no: 8, name: "Analysis" },
    { no: 9, name: "Summary" },
  ],
  nl: [
    { no: 1, name: "Introductie" },
    { no: 2, name: "Energieopwekking" },
    { no: 3, name: "Elektrolyse" },
    { no: 4, name: "H₂-opslag" },
    { no: 5, name: "H₂-verbruikers" },
    { no: 6, name: "Uitgaven" },
    { no: 7, name: "Subsidies" },
    { no: 8, name: "Analyse" },
    { no: 9, name: "Samenvatting" },
  ]
};

export function PageNavigator({ currentPage = 5 }: { currentPage?: number }) {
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
