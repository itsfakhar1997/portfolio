import type { CSSProperties, ReactElement } from 'react';
import type { ProjectWithMedia } from '@domain/entities/Project';
import { ConstructionScene, HrScene, OpsScene, ProductionScene, SaasScene, SalesScene, VendingScene } from './desktopScenes';
import { FitnessScene, WellnessScene } from './mobileScenes';

/** Visual identity of each project: a hue and a scene drawn for its subject. */
const ART: Record<string, { hue: number; Scene?: () => ReactElement }> = {
  'talent-tree-hrm': { hue: 248, Scene: HrScene },
  ezelogs: { hue: 88, Scene: ConstructionScene },
  revdsm: { hue: 132, Scene: SalesScene },
  'lift-buddy': { hue: 308, Scene: FitnessScene },
  'golden-ops': { hue: 45, Scene: OpsScene },
  'shl-london': { hue: 262, Scene: ProductionScene },
  'onkel-enno': { hue: 218, Scene: VendingScene },
  'your-inner-voice': { hue: 48, Scene: WellnessScene },
  tecaudex: { hue: 246, Scene: SaasScene },
  neighbor: { hue: 6 },
  obm: { hue: 152 },
  opul: { hue: 220 },
  'deal-asan': { hue: 164 },
  artistry: { hue: 224 },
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
