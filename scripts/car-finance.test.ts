import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { createContext, runInContext, Script } from 'node:vm';

const source = readFileSync(new URL('../src/pages/ignite-assets/car-finance.script.js', import.meta.url), 'utf8');
const html = readFileSync(new URL('../src/pages/ignite-assets/car-finance.body.html', import.meta.url), 'utf8');

function calculator() {
  const elements = new Map<string, { value: string; textContent: string; innerHTML: string; style: Record<string, string> }>();
  for (const tag of html.matchAll(/<[^>]+\bid="([^"]+)"[^>]*>/g)) {
    elements.set(tag[1], { value: tag[0].match(/\bvalue="([^"]*)"/)?.[1] ?? '', textContent: '', innerHTML: '', style: {} });
  }
  for (const [id, value] of Object.entries({ 'vehicle-dropdown': 'toyota_camry', 'cp-term': '60', 'dep-type': '0.15', 'dep-years': '10', 'lvb-lease-term': '36', 'lvb-buy-term': '60', 'oc-horizon': '10' })) {
    const element = elements.get(id);
    if (element) element.value = value;
  }
  const chartData = new Map<string, any>();
  class Chart {
    static defaults = { color: '', font: { family: '' } };
    constructor(canvas: unknown, config: unknown) {
      const entry = [...elements].find(([, el]) => el === canvas);
      if (entry) chartData.set(entry[0], config);
    }
    destroy() {}
  }
  const context = createContext({ Chart, document: { readyState: 'complete', getElementById: (id: string) => elements.get(id) } });
  runInContext(source, context);
  return { elements, chartData, context };
}

describe('Car Finance embedded script regression', () => {
  test('the entire raw script parses', () => expect(() => new Script(source)).not.toThrow());
  test('mount initializes all five calculators and their seven charts', () => {
    const { elements, chartData } = calculator();
    expect(elements.get('cp-monthly')?.textContent).toBe('$515');
    expect(elements.get('cp-financed')?.textContent).toBe('$26,304');
    expect(elements.get('lvb-total-lease')?.textContent).toBe('$16,750');
    expect(elements.get('tc-total-annual')?.textContent).toBe('$4,250/yr est.');
    expect(elements.get('oc-eol')?.textContent).toBe('$40,092');
    expect(chartData.size).toBe(7);
    expect(chartData.get('tc-tco-chart').data.datasets.map((d: any) => d.data[60])).toEqual([30900, 7500, 9000, 3750]);
  });
  test('opportunity cost updates and handles zero investment return', () => {
    const { elements, context } = calculator();
    const rate = elements.get('oc-rate');
    if (rate) rate.value = '0';
    runInContext('calcOC()', context);
    expect(elements.get('oc-eol')?.textContent).toBe('$33,600');
    expect(elements.get('oc-horizon-val')?.textContent).toBe('$33,600');
  });
});