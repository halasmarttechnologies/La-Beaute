import type { CallToAction } from "@/types/call-to-action";
import type { Service } from "@/types/service";

export interface SearchPanelProps {
  /** Everything that can be found. */
  readonly services: readonly Service[];
  /** Shown when nothing matches (the page with every treatment). */
  readonly allServices: CallToAction;
}

export interface SearchTriggerProps {
  /** Typography of the trigger, to match the navbar items next to it. */
  readonly className?: string;
}

export interface SearchResultsProps {
  readonly services: readonly Service[];
}
