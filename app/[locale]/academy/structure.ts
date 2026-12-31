/**
 * Thin adapter over lib/academy/registry.ts (single source of truth).
 * Keeps legacy exports derived from the three-tier registry so existing
 * callers and tests continue working without duplicated definitions.
 */
import {
  ENGLISH_SPECIALIZATION,
  MANDARIN_SPECIALIZATION,
  UNIVERSAL_CORE,
  getPublicTracks,
  resolveTrackDomains,
} from "../../../lib/academy/registry.ts";

export {
  CLUSTERS,
  DISCIPLINE_CODE_PATTERN,
  DISCIPLINES,
  DOMAIN_ORDER,
  ENGLISH_SPECIALIZATION,
  LANGUAGE_CLUSTER_CORE,
  MANDARIN_SPECIALIZATION,
  TRACKS,
  UNIVERSAL_CORE,
  UNIVERSAL_VIEW_ID,
  courseMatchesTrack,
  courseMatchesUniversalCore,
  getCluster,
  getDiscipline,
  getPublicTracks,
  getTrack,
  isKnownDiscipline,
  resolveTrackDomains,
  resolveTrackLayers,
  resolveUniversalDomains,
  type ClusterDef,
  type ClusterId,
  type DisciplineDef,
  type DomainGroup,
  type DomainKey,
  type Layer,
  type ResolveOptions,
  type TrackDef,
  type TrackLayers,
  type TrackVisibility,
} from "../../../lib/academy/registry.ts";

export const tracks: readonly string[] = getPublicTracks().map((track) => track.id);
export type Track = string;

export const universalCore = UNIVERSAL_CORE;
export const englishSpecialization = ENGLISH_SPECIALIZATION;
export const mandarinSpecialization = MANDARIN_SPECIALIZATION;

export const domains = resolveTrackDomains("english");
export const mandarinDomains = resolveTrackDomains("mandarin");
