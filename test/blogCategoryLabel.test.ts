import { describe, it, expect } from 'vitest';
import { dictionaries } from '../src/lib/i18n/dictionaries';

describe('ES blog category label', () => {
  it('shows "Concreto" not "Hormigón" for concrete category', () => {
    expect(dictionaries.es['blog.category.concrete']).toBe('Concreto');
  });

  it('fails if "Hormigón" reappears', () => {
    const label = dictionaries.es['blog.category.concrete'];
    expect(label).not.toContain('Hormigón');
    expect(label).not.toContain('hormigón');
  });
});
