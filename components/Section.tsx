import { HugeiconsIcon, IconSvgElement } from "@hugeicons/react";
import { TypographyH4 } from "./typography/TypographyH4";
import { ReactNode } from "react";

export function Section({
  icon,
  title,
  children,
}: {
  icon: IconSvgElement;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <HugeiconsIcon icon={icon} strokeWidth={2} />
        <TypographyH4>{title}</TypographyH4>
      </div>
      {children}
    </section>
  );
}
