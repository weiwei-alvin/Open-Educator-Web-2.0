import type { Translation } from "@/lib/fallback";
import type { common as source } from "../zh/common";

export const common: Translation<typeof source> = {
  siteName: "Open Educator Web",
  siteDescription: "A professional growth and training space for every educator.",
  skipToContent: "Skip to main content",
  navLabel: "Main menu",
  nav: {
    home: "Home",
    pathway: "My Learning",
    academy: "Academy",
    studio: "Studio",
    portfolio: "Portfolio",
    library: "Library",
    community: "Community",
    about: "About",
    help: "Help",
  },
  pending: ", {n} to report",
  status: {
    comingSoon: "Coming soon",
    planned: "Planned",
  },
  footer: {
    mission: "Empowering every educator to become a better educator.",
    preview: "Courses marked “Coming soon” are not open yet; everything else is ready to start.",
    feedback: "Give us feedback",
    motionOff: "Turn motion off",
  },
  notFound: {
    title: "We can’t find that page",
    body: "The address may be mistyped, or the page may have moved.",
    backHome: "Go to the home page",
  },
};
