/* eslint-disable metabase/no-color-literals -- we define chart colors here to avoid duplication */

import type { ChartColorV2 } from "../types";

import { getBaseColorsForThemeDefinitionOnly } from "./base-colors";

const baseColors = getBaseColorsForThemeDefinitionOnly();

export const DEFAULT_ACCENT_COLORS: ChartColorV2[] = [
  // Vircle BO2 chart palette
  "#2563EB", // accent0 - blue
  "#0D9488", // accent1 - teal
  "#EA449A", // accent2 - pink
  "#F59E0B", // accent3 - amber
  "#647285", // accent4 - slate
  "#8B5CF6", // accent5 - violet
  "#38BDF8", // accent6 - light blue
  "#F9A8D4", // accent7 - pastel pink
];

export const LIGHT_THEME_ACCENT_COLORS: ChartColorV2[] = [
  ...DEFAULT_ACCENT_COLORS,
  {
    base: baseColors.orion[10],
    tint: baseColors.orion[5],
    shade: baseColors.orion[20],
  },
];

export const DARK_THEME_ACCENT_COLORS: ChartColorV2[] = [
  ...DEFAULT_ACCENT_COLORS,
  {
    base: baseColors.orion[80],
    tint: baseColors.orion[80],
    shade: baseColors.orion[110],
  },
];
