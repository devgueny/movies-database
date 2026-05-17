import { cn } from "@/lib/utils";

export function TypographyH1({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string | undefined;
}) {
  return (
    <h1
      className={cn(
        "text-4xl font-extrabold tracking-tight text-balance",
        className,
      )}
    >
      {children}
    </h1>
  );
}
