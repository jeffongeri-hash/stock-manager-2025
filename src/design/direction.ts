export type DesignDirection = "a" | "b" | "c";

export const DIRECTION_META: Record<DesignDirection, { name: string; blurb: string }> = {
  a: { name: "A · Liquid chrome", blurb: "MediSync icy-blue liquid landing, navy/steel dark." },
  b: { name: "B · Fernhill desk", blurb: "Calm light dashboard, quiet rail, KPI tiles, no liquid." },
  c: { name: "C · Editorial ledger", blurb: "Warm paper, serif headlines, ruled figures, ink navy." },
};

const STORAGE_KEY = "pp-design-dir";

export function isDirection(value: string | null | undefined): value is DesignDirection {
  return value === "a" || value === "b" || value === "c";
}

export function readBuildDirection(): DesignDirection {
  const flag = import.meta.env.VITE_DESIGN_DIR;
  return isDirection(flag) ? flag : "a";
}

export function stripDesignPrefix(pathname: string): { direction: DesignDirection | null; pathname: string } {
  const match = pathname.match(/^\/d\/([abc])(?=\/|$)/);
  if (!match) return { direction: null, pathname };
  const rest = pathname.slice(match[0].length) || "/";
  return { direction: match[1] as DesignDirection, pathname: rest };
}

export function readStoredDirection(): DesignDirection | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isDirection(stored) ? stored : null;
  } catch {
    return null;
  }
}

export function storeDirection(direction: DesignDirection) {
  try {
    window.localStorage.setItem(STORAGE_KEY, direction);
  } catch {
    /* ignore quota / private mode */
  }
}

export function resolveDirection(pathname: string, search: string): DesignDirection {
  const fromPath = stripDesignPrefix(pathname).direction;
  if (fromPath) return fromPath;
  const query = new URLSearchParams(search).get("dir");
  if (isDirection(query)) return query;
  return readStoredDirection() ?? readBuildDirection();
}

export function withDirectionPath(pathname: string, direction: DesignDirection, usePrefix: boolean) {
  const clean = stripDesignPrefix(pathname).pathname;
  if (!usePrefix) return clean;
  return clean === "/" ? `/d/${direction}` : `/d/${direction}${clean}`;
}
