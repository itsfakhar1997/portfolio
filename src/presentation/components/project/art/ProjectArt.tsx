import type { CSSProperties, ReactElement } from 'react';
import type { ProjectWithMedia } from '@domain/entities/Project';
import { ConstructionScene, HrScene, OpsScene, ProductionScene, SaasScene, SalesScene, VendingScene } from './desktopScenes';
import { FitnessScene, WellnessScene } from './mobileScenes';

/** Visual identity of each project: a hue and a scene drawn for its subject. */
const ART: Record<string, { hue: number; Scene?: () => ReactElement }> = {
  'talent-tree-hrm': { hue: 248, Scene: HrScene },
  'construct-iq': { hue: 88, Scene: ConstructionScene },
  optivio: { hue: 132, Scene: SalesScene },
  'lift-buddy': { hue: 308, Scene: FitnessScene },
  'golden-ops': { hue: 45, Scene: OpsScene },
  'shl-london': { hue: 262, Scene: ProductionScene },
  'smart-vend': { hue: 218, Scene: VendingScene },
  'your-inner-voice': { hue: 48, Scene: WellnessScene },
  tecaudex: { hue: 350, Scene: SaasScene },
  neighbor: { hue: 6 },
  obm: { hue: 152 },
  opul: { hue: 220 },
  'deal-asan': { hue: 164 },
  artistry: { hue: 224 },
  consultex: { hue: 168 },
  movejoy: { hue: 43 },
  gadger: { hue: 222 },
  jurid: { hue: 28 },
  'mousse-care': { hue: 18 },
  thestore: { hue: 30 },
  bank: { hue: 100 },
  'dino-painting': { hue: 164 },
  'flawless-finishing': { hue: 4 },
  'just-bank': { hue: 18 },
  'new-haven': { hue: 28 },
  preesoft: { hue: 250 },
  'social-remit': { hue: 192 },
  'site-finder': { hue: 178 },
  'neural-canopy': { hue: 240 },
  drivon: { hue: 222 },
  'boulevard-construction': { hue: 22 },
  'float-bot': { hue: 265 },
  urbane: { hue: 226 },
  'swifthand-painting': { hue: 262 },
  'artificial-infinity': { hue: 262 },
};

const FALLBACK = { hue: 250 };

export const projectHue = (slug: string) => (ART[slug] ?? FALLBACK).hue;

export const hueStyle = (slug: string) => ({ '--hue': projectHue(slug) }) as CSSProperties;

export function ProjectArt({ project }: { project: ProjectWithMedia }) {
  const Scene = ART[project.slug]?.Scene ?? SaasScene;
  return (
    <svg className="art" viewBox="0 0 640 440" preserveAspectRatio="xMidYMid meet" role="img" aria-label={`Concept illustration for ${project.name}`}>
      <Scene />
    </svg>
  );
}
