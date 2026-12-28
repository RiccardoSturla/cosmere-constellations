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

  it('never hands over a name that the reader has not met', () => {
    const { stars } = look(graph, reading, {});
    expect(stars.get(star('zane'))).toMatchObject({ known: false, name: '' });
    expect(stars.get(star('ruin'))?.name).toBe('');
    expect(stars.get(star('vin'))?.name).toBe('Vin');
  });

  it('makes everybody new in an open book look the same', () => {
    const { stars } = look(graph, { 'mistborn-era-1': 0.5 }, {});
    const met = [...stars.values()].filter((s) => s.known);
    expect(new Set(met.map((s) => s.weight)).size).toBe(1);
    expect(met.some((s) => s.dead)).toBe(false);
  });

  it('keeps to the main people where there is little room, until somebody is chosen', () => {
    const big = sagaGraph(buildGraph(atlas), 'stormlight-archive');
    const all = { 'stormlight-archive': 5 };
    const drawn = (focus?: Star) =>
      [...look(big, all, { crowded: true, focus }).links].filter(([, v]) => v.stage);
    expect(drawn().length).toBeLessThan(80);
    const { stars, crowded } = look(big, all, { crowded: true });
    expect(crowded).toBe(true);
    expect(drawn().every(([l]) => stars.get(l.from)!.main && stars.get(l.to)!.main)).toBe(true);
    expect(drawn(big.byKey.get('stormlight-archive/ym')).length).toBeGreaterThan(200);
  });

  it('shows only a shape on the home page', () => {
    const { stars } = look(graph, { 'mistborn-era-1': 3 }, { asleep: true, silhouette: true });
    expect([...stars.values()].every((s) => s.lit && !s.dead && !s.name)).toBe(true);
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
