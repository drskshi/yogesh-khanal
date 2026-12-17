import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
  className?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  external = false,
  className,
}: ButtonProps) {
  return (
    <a
      href={href}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition duration-200",
        variant === "primary"
          ? "bg-accent text-on-accent shadow-card hover:-translate-y-0.5 hover:shadow-lift"
          : "border border-line bg-paper text-ink hover:-translate-y-0.5 hover:shadow-card",
        className
      )}
    >
      {children}
    </a>
  );
}
