export type Site = {
  host: string;
  name: string;
  /** A file in public/sites. */
  icon: string;
  /** In pixels. A mark without a tile looks larger, so it gets less. */
  iconSize: 40 | 48;
};

export const HOME: Site = {
  host: "uptonm.dev",
  name: "uptonm.dev",
  icon: "uptonm.png",
  iconSize: 48,
};

/** Every site that signs in here. This page leads back to these hosts only. */
export const SITES: readonly Site[] = [
  HOME,
  {
    host: "budget.uptonm.dev",
    name: "Budget",
    icon: "budget.png",
    iconSize: 48,
  },
  {
    host: "tools.uptonm.dev",
    name: "Agent Tools",
    icon: "agent-tools.svg",
    iconSize: 40,
  },
];
