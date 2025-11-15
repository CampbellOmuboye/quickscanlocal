"use client";

import { useState } from "react";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { ConsumerAccordion } from "./consumer-accordion";

export type ProfileType = "Natural Gas" | "Gray Hydrogen";

export interface Consumer {
  id: number;
  name: string;
  profile: ProfileType | null;
}

const translations = {
  en: {
    title: "Hydrogen Consumers",
    subtitle: "Add up to 3 consumer profiles and enter or adjust basic energy usage data.",
    addConsumer: "Add Consumer",
  },
  nl: {
    title: "Waterstofverbruikers",
    subtitle: "Voeg maximaal 3 verbruikersprofielen toe en voer basisgegevens over energieverbruik in of pas deze aan.",
    addConsumer: "Verbruiker toevoegen",
  }
}

export function H2Consumers() {
  const { language } = useLanguage();
  const t = translations[language];
  const [consumers, setConsumers] = useState<Consumer[]>([
    { id: 1, name: "Consumer 1", profile: "Natural Gas" }
  ]);

  const addConsumer = () => {
    if (consumers.length < 3) {
      setConsumers(prev => [
        ...prev,
        { id: prev.length + 1, name: `Consumer ${prev.length + 1}`, profile: null }
      ]);
    }
  };

  const updateConsumerProfile = (id: number, profile: ProfileType) => {
    setConsumers(prev => prev.map(c => c.id === id ? { ...c, profile } : c));
  };
  
  const handleNameChange = (id: number, newName: string) => {
    setConsumers(prev => prev.map(c => c.id === id ? { ...c, name: newName } : c));
  };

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

      <Accordion type="multiple" defaultValue={["consumer-1"]} className="space-y-4">
        {consumers.map((consumer) => (
          <ConsumerAccordion
            key={consumer.id}
            consumer={consumer}
            onProfileChange={updateConsumerProfile}
            onNameChange={handleNameChange}
          />
        ))}
      </Accordion>

      {consumers.length < 3 && (
        <div className="mt-6 flex justify-center">
          <Button onClick={addConsumer}>
            <PlusCircle className="mr-2 h-4 w-4" />
            {t.addConsumer}
          </Button>
        </div>
      )}
    </div>
  );
}
