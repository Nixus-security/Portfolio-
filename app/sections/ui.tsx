import { cn } from "@/lib/utils";

export const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function SectionTitle({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="text-sm font-semibold text-label">{label}</p>
      <h2 id={id} className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
        {children}
      </h2>
    </div>
  );
}

export function TextLink({
  href,
  children,
  className,
  external,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "inline-flex min-h-11 items-center gap-1.5 rounded-md font-semibold text-accent underline decoration-sage-strong decoration-2 underline-offset-4 transition-colors hover:decoration-accent active:text-accent-active",
        focusRing,
        className,
      )}
    >
      {children}
    </a>
  );
}

export function PrimaryButton({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "inline-flex min-h-12 items-center gap-2 rounded-md bg-accent px-6 text-base font-semibold text-white shadow-sm transition-[background-color,transform,box-shadow] hover:-translate-y-px hover:bg-accent-hover hover:shadow-md active:translate-y-0 active:bg-accent-active active:shadow-none",
        focusRing,
      )}
    >
      {children}
    </a>
  );
}

export function SecondaryButton({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "inline-flex min-h-12 items-center gap-2 rounded-md border border-accent bg-surface px-6 text-base font-semibold text-accent transition-colors hover:bg-sage active:bg-sage-strong",
        focusRing,
      )}
    >
      {children}
    </a>
  );
}
