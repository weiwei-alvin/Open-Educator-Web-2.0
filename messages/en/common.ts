import type { Translation } from "@/lib/fallback";
import type { common as source } from "../zh/common";

export const common: Translation<typeof source> = {
  siteName: "Open Educator Web",
  siteDescription: "A professional growth and training space for every educator.",
  skipToContent: "Skip to main content",
  navLabel: "Main menu",
  menuButton: "Menu",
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
    account: "Account",
  },
  pending: ", {n} to report",
  status: {
    comingSoon: "Coming soon",
    planned: "Planned",
  },
  backup: {
    menu: "Backup",
    export: "Export full backup",
    restore: "Restore backup",
    note: "The backup file holds all your records in this browser and is saved only to your device. Nothing is sent.",
    bad: "That file is not a backup of this site; nothing was restored.",
    tooLarge: "That file is too large to be a backup of this site; nothing was restored. Please check you picked the backup file you exported earlier.",
    badRecord: "Some records in that backup are damaged or in the wrong format, so to protect your existing data nothing was restored.",
    conflict: "Restoring will overwrite {n} of your existing records. Restore anyway? Cancelling leaves your records untouched.",
    restored: "Backup restored.",
    cancelled: "Restore cancelled; your records were not touched.",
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
