export type SiteId =
  | "budget"
  | "facet"
  | "home"
  | "cairn"
  | "maplibre-gl-style-editor"
  | "convert-kit";

export type Site = {
  id: SiteId;
  label: string;
  url: string;
  iconSrc: string;
  github: {
    owner: string;
    repo: string;
  };
  vercel: {
    projectId: string;
    projectName: string;
  };
};

/** The sites on the dashboard, with their GitHub and Vercel identifiers. */
export const SITES: readonly Site[] = [
  {
    id: "budget",
    label: "Budget",
    url: "https://budget.uptonm.dev",
    iconSrc: "/gates/budget.png",
    github: { owner: "uptonm", repo: "budget" },
    vercel: {
      projectId: "prj_ZDwVui2ChKODqXJGier9v6HEVpFj",
      projectName: "budget",
    },
  },
  {
    id: "facet",
    label: "Facet",
    url: "https://facet.uptonm.dev",
    iconSrc: "/gates/facet.png",
    github: { owner: "uptonm", repo: "facet" },
    vercel: {
      projectId: "prj_TUalUAUdWYpTyN4GIVZQYAN25RoL",
      projectName: "facet",
    },
  },
  {
    id: "home",
    label: "Home",
    url: "https://home.uptonm.dev",
    iconSrc: "/gates/home.png",
    github: { owner: "uptonm", repo: "home" },
    vercel: {
      projectId: "prj_nj4Rdy5a5ZZfnYw4o01Uw7NAut0s",
      projectName: "home",
    },
  },
  {
    id: "cairn",
    label: "Cairn",
    url: "https://cairn.uptonm.dev",
    iconSrc: "/gates/cairn.png",
    github: { owner: "uptonm", repo: "cairn" },
    vercel: {
      projectId: "prj_bAtU7VLbmDJ5W6drW6IkFzuMrVr2",
      projectName: "cairn",
    },
  },
  {
    id: "maplibre-gl-style-editor",
    label: "Map",
    url: "https://map.uptonm.dev",
    iconSrc: "/gates/maplibre-gl-style-editor.png",
    github: { owner: "uptonm", repo: "maplibre-gl-style-editor" },
    vercel: {
      projectId: "prj_qWUibNeus2300Ff0kbx1O6wW6QCu",
      projectName: "maplibre-gl-style-editor",
    },
  },
  {
    id: "convert-kit",
    label: "Convert",
    url: "https://convert.uptonm.dev",
    iconSrc: "/gates/convert-kit.png",
    github: { owner: "uptonm", repo: "convert-kit" },
    vercel: {
      projectId: "prj_ilghrjLs0ZDLKd9b1eeiR1TgEuve",
      projectName: "convert-kit",
    },
  },
] as const;
