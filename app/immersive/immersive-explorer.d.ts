import type { ReactElement } from "react";

export type IndustrySelection = {
  categoryId: string;
  modality?: string;
};

type ExplorerStock = {
  symbol: string;
  name: string;
};

export function matchesIndustrySelection(
  symbol: string,
  selection: IndustrySelection,
): boolean;

export function ImmersiveExplorer(props?: {
  selection?: IndustrySelection;
  onSelectionChange?: (selection: IndustrySelection) => void;
  stocks?: ExplorerStock[];
  showStockList?: boolean;
}): ReactElement;
