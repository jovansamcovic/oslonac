"use client";

import type { ReactNode } from "react";

import { DeviceClientComposite } from "@/src/6-shared/ui/device-composite/device-client-composite";

import { Sheet } from "../bottom-sheet";
import { Dialog } from "../dialog";

type ResponsiveDialogProps = {
  isMobile: boolean;
  open: boolean;
  onClose: () => void;
  title: string;
  closeLabel: string;
  children: ReactNode;
};

/** Isti obrazac kao u referentnom projektu: mobile → Sheet, desktop → Dialog. */
export function ResponsiveDialog(props: ResponsiveDialogProps) {
  return <DeviceClientComposite mobile={Sheet} desktop={Dialog} {...props} />;
}
