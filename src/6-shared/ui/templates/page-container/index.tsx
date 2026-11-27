import type { ReactNode } from "react";

import { cn } from "@/src/6-shared/lib";

type PageContainerProps = { children: ReactNode; size?: "narrow" | "default" | "wide"; className?: string };

const widths = { narrow: "max-w-[640px]", default: "max-w-[960px]", wide: "max-w-[1200px]" };

export function PageContainer({ children, size = "default", className }: PageContainerProps) {
  return <div className={cn("mx-auto w-full px-5 sm:px-8", widths[size], className)}>{children}</div>;
}
