/**
 * Three-tier Academy curriculum registry (single source of truth):
 * 1. Universal core (`universal`): shared by every teacher regardless of subject.
 * 2. Cluster core (`cluster`): shared by related subjects as needed
 *    (e.g., language -> 06 SLA, humanities -> HUM-01, stem -> STEM-01).
 * 3. Subject specialization (`subject`): CK and PCK unique to one teaching track.
 *
 * Legacy codes 01–21 and C01–C12 are preserved unchanged; new cluster/subject
 * disciplines use `<PREFIX>-<NN>` (2–6 uppercase letters + two digits) so
 * they never collide with course module IDs like `m0`–`m8`.
 *
 * Relative imports only so both Next.js and `node --test` can load this file.
 */

export type Layer = "universal" | "cluster" | "subject";
export type DomainKey = "foundations" | "specialization" | "curriculum" | "practice" | "profession";
export type ClusterId = "language" | "humanities" | "stem";
export type TrackVisibility = "public" | "draft";

export type DisciplineDef = {
  code: string;
  layer: Layer;
  domain: DomainKey;
  clusterId?: ClusterId;
  trackId?: string;
  /** Optional universal disciplines extended by this subject discipline. */
  extends?: readonly string[];
};

export type ClusterDef = {
  id: ClusterId;
  status: "active" | "planned";
  disciplines: readonly string[];
};

export type TrackDef = {
  id: string;
  clusterId: ClusterId;
  visibility: TrackVisibility;
  /** Universal disciplines superseded on this track by subject extensions. */
  replacedUniversal?: readonly string[];
};

export type DomainGroup = {
  key: DomainKey;
  numeral: string;
  disciplines: string[];
};

export type TrackLayers = {
  universal: DisciplineDef[];
  cluster: DisciplineDef[];
  subject: DisciplineDef[];
};

export type ResolveOptions = {
  disciplines?: readonly DisciplineDef[];
  tracks?: readonly TrackDef[];
};

export const DOMAIN_ORDER = [
  { key: "foundations", numeral: "Ⅰ" },
  { key: "specialization", numeral: "Ⅱ" },
  { key: "curriculum", numeral: "Ⅲ" },
  { key: "practice", numeral: "Ⅳ" },
  { key: "profession", numeral: "Ⅴ" },
] as const satisfies readonly { key: DomainKey; numeral: string }[];

export const DISCIPLINE_CODE_PATTERN = /^(0[1-9]|1[0-9]|2[01]|C(0[1-9]|1[0-2])|[A-Z]{2,6}-[0-9]{2})$/;

const universalDisciplines: readonly DisciplineDef[] = [
  // Ⅰ Foundations of Education
  { code: "01", layer: "universal", domain: "foundations" },
  { code: "02", layer: "universal", domain: "foundations" },
  { code: "03", layer: "universal", domain: "foundations" },
  { code: "04", layer: "universal", domain: "foundations" },
  // Ⅲ Curriculum and Instruction
  { code: "11", layer: "universal", domain: "curriculum" },
  { code: "12", layer: "universal", domain: "curriculum" },
  { code: "13", layer: "universal", domain: "curriculum" },
  { code: "14", layer: "universal", domain: "curriculum" },
  { code: "15", layer: "universal", domain: "curriculum" },
  // Ⅳ Classroom and Educational Practice
  { code: "16", layer: "universal", domain: "practice" },
  { code: "17", layer: "universal", domain: "practice" },
  { code: "18", layer: "universal", domain: "practice" },
  // Ⅴ Teacher Professionalism and Educational Governance
  { code: "19", layer: "universal", domain: "profession" },
  { code: "20", layer: "universal", domain: "profession" },
  { code: "21", layer: "universal", domain: "profession" },
];

const clusterDisciplines: readonly DisciplineDef[] = [
  { code: "06", layer: "cluster", domain: "specialization", clusterId: "language" },
  { code: "HUM-01", layer: "cluster", domain: "specialization", clusterId: "humanities" },
  { code: "STEM-01", layer: "cluster", domain: "specialization", clusterId: "stem" },
];

const englishSubjectDisciplines: readonly DisciplineDef[] = [
  { code: "05", layer: "subject", domain: "specialization", trackId: "english" },
  { code: "07", layer: "subject", domain: "specialization", trackId: "english" },
  { code: "08", layer: "subject", domain: "specialization", trackId: "english" },
  { code: "09", layer: "subject", domain: "specialization", trackId: "english" },
  { code: "10", layer: "subject", domain: "specialization", trackId: "english" },
];

const mandarinSubjectDisciplines: readonly DisciplineDef[] = [
  { code: "C01", layer: "subject", domain: "specialization", trackId: "mandarin" },
  { code: "C02", layer: "subject", domain: "specialization", trackId: "mandarin" },
  { code: "C03", layer: "subject", domain: "specialization", trackId: "mandarin" },
  { code: "C04", layer: "subject", domain: "specialization", trackId: "mandarin" },
  { code: "C05", layer: "subject", domain: "specialization", trackId: "mandarin" },
  { code: "C06", layer: "subject", domain: "specialization", trackId: "mandarin" },
  { code: "C07", layer: "subject", domain: "specialization", trackId: "mandarin" },
  { code: "C08", layer: "subject", domain: "specialization", trackId: "mandarin" },
  { code: "C09", layer: "subject", domain: "curriculum", trackId: "mandarin", extends: ["13"] },
  { code: "C10", layer: "subject", domain: "curriculum", trackId: "mandarin", extends: ["14"] },
  { code: "C11", layer: "subject", domain: "curriculum", trackId: "mandarin", extends: ["15"] },
  { code: "C12", layer: "subject", domain: "practice", trackId: "mandarin", extends: ["16", "17"] },
];

export const CLUSTERS: readonly ClusterDef[] = [
  { id: "language", status: "active", disciplines: ["06"] },
  { id: "humanities", status: "planned", disciplines: ["HUM-01"] },
  { id: "stem", status: "planned", disciplines: ["STEM-01"] },
];

export const DISCIPLINES: readonly DisciplineDef[] = [
  ...universalDisciplines,
  ...clusterDisciplines,
  ...englishSubjectDisciplines,
  ...mandarinSubjectDisciplines,
];

export const TRACKS: readonly TrackDef[] = [
  { id: "english", clusterId: "language", visibility: "public" },
  {
    id: "mandarin",
    clusterId: "language",
    visibility: "public",
    replacedUniversal: ["13", "14", "15", "16", "17"],
  },
];

export const UNIVERSAL_CORE = universalDisciplines.map(({ code }) => code);
export const LANGUAGE_CLUSTER_CORE = ["06"] as const;
export const ENGLISH_SPECIALIZATION = englishSubjectDisciplines.map(({ code }) => code);
export const MANDARIN_SPECIALIZATION = mandarinSubjectDisciplines.map(({ code }) => code);

const legacyNumeric = /^\d{2}$/;

function compareDisciplines(a: DisciplineDef, b: DisciplineDef): number {
  const aNum = legacyNumeric.test(a.code);
  const bNum = legacyNumeric.test(b.code);
  if (aNum && bNum) return Number(a.code) - Number(b.code);
  if (aNum !== bNum) return aNum ? -1 : 1;
  if (a.layer !== b.layer) {
    if (a.layer === "cluster") return -1;
    if (b.layer === "cluster") return 1;
  }
  return a.code < b.code ? -1 : a.code > b.code ? 1 : 0;
}

export function getDiscipline(
  code: string,
  disciplines: readonly DisciplineDef[] = DISCIPLINES,
): DisciplineDef | undefined {
  return disciplines.find((item) => item.code === code);
}

export function isKnownDiscipline(
  code: string,
  disciplines: readonly DisciplineDef[] = DISCIPLINES,
): boolean {
  return getDiscipline(code, disciplines) !== undefined;
}

export function getCluster(
  id: ClusterId,
  clusters: readonly ClusterDef[] = CLUSTERS,
): ClusterDef | undefined {
  return clusters.find((item) => item.id === id);
}

export function getTrack(
  id: string,
  tracks: readonly TrackDef[] = TRACKS,
): TrackDef | undefined {
  return tracks.find((item) => item.id === id);
}

export function getPublicTracks(
  tracks: readonly TrackDef[] = TRACKS,
): TrackDef[] {
  return tracks.filter((item) => item.visibility === "public");
}

function resolveTrackDef(
  trackOrId: string | TrackDef,
  tracks: readonly TrackDef[] = TRACKS,
): TrackDef {
  if (typeof trackOrId !== "string") return trackOrId;
  const found = getTrack(trackOrId, tracks);
  if (!found) throw new Error(`Unknown track "${trackOrId}"`);
  return found;
}

export function resolveTrackLayers(
  trackOrId: string | TrackDef,
  options?: ResolveOptions,
): TrackLayers {
  const track = resolveTrackDef(trackOrId, options?.tracks);
  const disciplines = options?.disciplines ?? DISCIPLINES;
  const replaced = new Set(track.replacedUniversal ?? []);
  return {
    universal: disciplines.filter(
      (item) => item.layer === "universal" && !replaced.has(item.code),
    ),
    cluster: disciplines.filter(
      (item) => item.layer === "cluster" && item.clusterId === track.clusterId,
    ),
    subject: disciplines.filter(
      (item) => item.layer === "subject" && item.trackId === track.id,
    ),
  };
}

export function resolveTrackDomains(
  trackOrId: string | TrackDef,
  options?: ResolveOptions,
): DomainGroup[] {
  const { universal, cluster, subject } = resolveTrackLayers(trackOrId, options);
  const all = [...universal, ...cluster, ...subject];
  return DOMAIN_ORDER.map(({ key, numeral }) => ({
    key,
    numeral,
    disciplines: all
      .filter((item) => item.domain === key)
      .sort(compareDisciplines)
      .map(({ code }) => code),
  }));
}

export function courseMatchesTrack(
  course: { discipline: string; tracks?: readonly string[] },
  trackOrId: string | TrackDef,
  options?: ResolveOptions,
): boolean {
  const track = resolveTrackDef(trackOrId, options?.tracks);
  if (course.tracks && course.tracks.length > 0 && !course.tracks.includes(track.id)) {
    return false;
  }
  const domains = resolveTrackDomains(track, options);
  return domains.some((domain) => domain.disciplines.includes(course.discipline));
}

export const UNIVERSAL_VIEW_ID = "core" as const;

export function resolveUniversalDomains(
  options?: Pick<ResolveOptions, "disciplines">,
): DomainGroup[] {
  const disciplines = options?.disciplines ?? DISCIPLINES;
  const universal = disciplines.filter((item) => item.layer === "universal");
  return DOMAIN_ORDER.map(({ key, numeral }) => ({
    key,
    numeral,
    disciplines: universal
      .filter((item) => item.domain === key)
      .sort(compareDisciplines)
      .map(({ code }) => code),
  }));
}

export function courseMatchesUniversalCore(
  course: { discipline: string; tracks?: readonly string[] },
  options?: Pick<ResolveOptions, "disciplines">,
): boolean {
  if (course.tracks && course.tracks.length > 0) {
    return false;
  }
  return resolveUniversalDomains(options).some((domain) =>
    domain.disciplines.includes(course.discipline),
  );
}
