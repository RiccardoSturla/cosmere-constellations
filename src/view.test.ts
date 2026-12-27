import { describe, expect, it } from 'vitest';
import { atlas } from './atlas/atlas';
import { buildGraph, findPath, type Star, sagaGraph } from './atlas/graph';
import { look } from './view';

const graph = sagaGraph(buildGraph(atlas), 'mistborn-era-1');
const star = (id: string) => graph.byKey.get(`mistborn-era-1/${id}`)!;
const reading = { 'mistborn-era-1': 1 };

describe('look', () => {
  it('lights everything when nothing is chosen', () => {
    const { stars } = look(graph, reading, {});
    expect([...stars.values()].every((s) => s.lit)).toBe(true);
  });

  it('dims everything under a page', () => {
    const { stars } = look(graph, reading, { asleep: true });
    expect([...stars.values()].some((s) => s.lit)).toBe(false);
  });

  it('lights a chosen star and its neighbours only', () => {
    const { stars, links } = look(graph, reading, { focus: star('mare') });
    const lit = [...stars].filter(([, v]) => v.lit).map(([s]) => s.name);
    expect(lit.sort()).toEqual(['Kelsier', 'Mare', 'Marsh']);
    expect([...links.values()].filter((l) => l.active)).toHaveLength(2);
  });

  it('draws the lesser bonds of a crowded sky faintly, until somebody is chosen', () => {
    const big = sagaGraph(buildGraph(atlas), 'stormlight-archive');
    const all = { 'stormlight-archive': 5 };
    const faint = (focus?: Star) =>
      [...look(big, all, { focus }).links].filter(([, v]) => v.faint).map(([l]) => l.id);
    expect(faint().length).toBeGreaterThan(200);
    expect(faint()).not.toContain('stormlight-archive/kaladin~stormlight-archive/syl');
    expect(faint(big.byKey.get('stormlight-archive/ym'))).toEqual([]);
    expect([...look(graph, reading, {}).links.values()].some((l) => l.faint)).toBe(false);
  });

  it('hides the kinds of bond that are switched off', () => {
    const { links } = look(graph, reading, { muted: new Set(['conflict']) });
    const kinds = new Set([...links.values()].map((l) => l.stage?.kind));
    expect(kinds.has('conflict')).toBe(false);
    expect(kinds.has('love')).toBe(true);
  });

  it('keeps a traced path visible even if its kind is switched off, and knows its direction', () => {
    const path = findPath(graph, star('camon'), star('elend'), reading)!;
    const { links } = look(graph, reading, { path, muted: new Set(['conflict', 'love']) });
    const steps = path.map((s) => links.get(s.link)!);
    expect(steps.map((s) => s.step)).toEqual([0, 1]);
    expect(steps.every((s) => s.stage)).toBe(true);
    expect(steps.map((s) => s.reversed)).toEqual([true, false]);
  });
});
