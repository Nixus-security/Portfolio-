import { AcademicCapIcon, BriefcaseIcon } from "@heroicons/react/24/outline";
import Timeline, { type TimelineEntry } from "@/components/ui/timeline-02";
import { SectionTitle } from "./ui";
import { education, experiences } from "../data";

const toEdu = (e: (typeof education)[number]): TimelineEntry => ({
  title: e.title,
  company: e.place,
  period: e.period,
  icon: AcademicCapIcon,
});

const entries: TimelineEntry[] = [
  ...education.slice(0, 2).map(toEdu),
  ...experiences.map((e) => ({
    title: e.role,
    company: e.place,
    period: e.period,
    technologies: e.points,
    icon: BriefcaseIcon,
  })),
  ...education.slice(2).map(toEdu),
];

export function Parcours() {
  return (
    <section id="parcours" aria-labelledby="parcours-title" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionTitle id="parcours-title" label="Parcours">
            Du commerce à la cybersécurité.
          </SectionTitle>
          <p className="-mt-6 max-w-sm text-muted-foreground">
            Un bac pro vente, des jobs au contact des clients, puis un bachelor en cybersécurité à Ynov Lyon.
          </p>
        </div>
        <div className="min-w-0">
          <Timeline entries={entries} />
        </div>
      </div>
    </section>
  );
}
