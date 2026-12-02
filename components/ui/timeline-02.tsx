// 21st.dev · shadcnui-blocks/timeline-02, adapté : données en props, Heroicons, palette du CV.
import { CalendarIcon } from "@heroicons/react/24/outline";
import { Badge } from "@/components/ui/badge";

export type TimelineEntry = {
  title: string;
  company: string;
  period: string;
  description?: string;
  technologies?: string[];
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

export default function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <div className="relative ml-4">
      <div className="absolute inset-y-0 left-0 border-l-2 border-border" aria-hidden="true" />
      <ol>

      {entries.map(({ company, description, period, technologies, title, icon: Icon }) => (
        <li data-reveal className="relative pb-12 pl-10 last:pb-0" key={`${title}-${period}`}>
          <div className="absolute left-px flex size-9 -translate-x-1/2 items-center justify-center rounded-full border border-border bg-background">
            <Icon className="size-5 text-accent" aria-hidden="true" />
          </div>

          <div className="space-y-3">
            <p className="text-base font-medium text-foreground">{company}</p>
            <div>
              <h3 className="font-display text-xl font-bold tracking-[-0.01em] text-foreground">{title}</h3>
              <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                <CalendarIcon className="size-4" aria-hidden="true" />
                <span>{period}</span>
              </p>
            </div>
            {description && <p className="text-pretty text-sm text-muted-foreground sm:text-base">{description}</p>}
            {technologies && technologies.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>
            )}
          </div>
        </li>
      ))}
      </ol>
    </div>
  );
}
