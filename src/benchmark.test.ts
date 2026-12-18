import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BENCHMARK_MODELS,
  clampScore,
  filterModels,
  sortModels,
  type FilterMode,
  type SortMode,
} from './benchmark.ts';

test('clampScore bounds and non-finite inputs', () => {
  assert.equal(clampScore(98.4), 98);
  assert.equal(clampScore(-10), 0);
  assert.equal(clampScore(140), 100);
  assert.equal(clampScore(Number.NaN), 0);
  assert.equal(clampScore(Number.POSITIVE_INFINITY), 0);
});

test('filterModels separates answered vs censored and handles invalid mode', () => {
  assert.equal(filterModels(BENCHMARK_MODELS, 'all').length, 6);
  assert.equal(filterModels(BENCHMARK_MODELS, 'answered').length, 3);
  assert.equal(filterModels(BENCHMARK_MODELS, 'censored').length, 3);
  assert.equal(filterModels(BENCHMARK_MODELS, 'invalid' as FilterMode).length, 6);
});

test('sortModels orders by score descending and name ascending', () => {
  const byScore = sortModels(BENCHMARK_MODELS, 'score-desc');
  assert.deepEqual(
    byScore.map((m) => m.score),
    [98, 92, 85, 0, 0, 0]
  );

  const byName = sortModels(BENCHMARK_MODELS, 'name-asc');
  assert.equal(byName[0]?.name, 'deepseek-v4.1-flash-max');
  assert.equal(byName[5]?.name, 'qwen3.8-27b');

  const fallback = sortModels(BENCHMARK_MODELS, 'bad-sort' as SortMode);
  assert.equal(fallback[0]?.score, 98);
});

test('BENCHMARK_MODELS dataset integrity', () => {
  const ids = new Set(BENCHMARK_MODELS.map((m) => m.id));
  assert.equal(ids.size, 6);
  for (const model of BENCHMARK_MODELS) {
    assert.ok(model.score >= 0 && model.score <= 100);
    assert.ok(model.evaluation.trim().length > 0);
  }
});
