import type { TextareaHTMLAttributes } from "react";

import { cn } from "@/src/6-shared/lib";

import { fieldBase } from "../input";

export function Textarea({ className, rows = 4, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea rows={rows} className={cn(fieldBase, "resize-none py-3 leading-relaxed", className)} {...props} />;
}
