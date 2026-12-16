import test from 'node:test';
import assert from 'node:assert/strict';
import { HOMEPAGE_COPY } from './homepage';

test('homepage copy includes both English and Vietnamese locales with complete structure', () => {
  for (const locale of ['en', 'vi'] as const) {
    const copy = HOMEPAGE_COPY[locale];
    assert.ok(copy.hero.headline.length > 0);
    assert.ok(copy.hero.proposition.length > 0);
    assert.equal(copy.philosophy.pillars.length, 3);
    assert.equal(copy.process.steps.length, 4);
    assert.equal(copy.methodology.principles.length, 7);
    assert.equal(copy.roleOfAi.items.length, 6);
    assert.equal(copy.repository.highlights.length, 3);
    assert.equal(
      copy.repository.notebookUrl,
      'https://notebook.google.com/notebook/787a541d-62d5-4c2c-98a5-3ace3de112b1',
    );

    const serialized = JSON.stringify(copy).toLowerCase();
    assert.equal(serialized.includes('lorem ipsum'), false);
  }
});

test('English and Vietnamese copy preserve required headlines and integrated NotebookLM link', () => {
  const en = HOMEPAGE_COPY.en;
  assert.equal(en.hero.proposition, 'Better Questions. Deeper Understanding.');
  assert.equal(en.hero.headline, 'Learn to Think. Learn to Understand.');
  assert.equal(en.philosophy.headline, 'Learning Is More Than Knowing the Answer.');
  assert.equal(en.process.headline, 'An Environment for Deeper Learning.');
  assert.equal(en.methodology.headline, 'Built Around How People Learn.');
  assert.equal(en.roleOfAi.headline, 'AI Should Help You Think, Not Think for You.');
  assert.equal(en.finalCta.headline, 'Your Journey of Understanding Begins Here.');
  assert.equal(
    HOMEPAGE_COPY.vi.repository.headline,
    'Kho tài liệu tích hợp Google NotebookLM',
  );
});
