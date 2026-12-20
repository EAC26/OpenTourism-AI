// Tiny supervised nearest-neighbor classifier. All examples are synthetic.
(function (root) {
  'use strict';

  const samples = {
    sail: [
      'catamarã ilha velejar barco mergulho',
      'barco isla mujeres veleiro',
      'catamarán snorkel isla mujeres velero',
      'boat trip island sailing catamaran snorkeling',
    ],
    ruins: [
      'arqueologia pirâmides ruínas maias chichén itzá',
      'tulum ruinas mayas historia pirámide',
      'mayan ruins pyramids history archaeology temples',
    ],
    cave: [
      'cenote caverna nadar gruta cenotes',
      'cenotes cuevas agua dulce cenote',
      'caves cavern freshwater swimming cenote',
    ],
    ride: [
      'traslado aeroporto transfer hotel van',
      'transporte aeropuerto traslado camioneta',
      'airport shuttle transfer pickup taxi ride',
    ],
  };

  function terms(text) {
    const normal = text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
    return new Set(normal.match(/[a-z]{4,}/g) || []);
  }

  const rows = Object.entries(samples).flatMap(([label, examples]) =>
    examples.map((example) => ({ label, tokens: terms(example) })),
  );

  function classify(text) {
    const input = terms(text);
    const scores = new Map();
    for (const { label, tokens } of rows) {
      const overlap = [...tokens].filter((word) => input.has(word)).length;
      const score = overlap / Math.sqrt(tokens.size * (input.size || 1));
      scores.set(label, Math.max(score, scores.get(label) || 0));
    }
    const [best, next] = [...scores].sort((a, b) => b[1] - a[1]);
    if (!best[1] || next[1] >= best[1] * 0.75) return null;
    return best[0];
  }

  if (typeof module !== 'undefined') module.exports = { classify };
  else root.Inquiry = { classify };
})(globalThis);
