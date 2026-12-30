// The order to work in: what changes everything else comes first.
const first = ['silhouette', 'composition', 'field-of-view', 'tone-mapping'];
const chapters = ['Shape', 'Light', 'Surface', 'Air and water', 'Motion', 'Camera', 'Style', 'Clean picture', 'Speed'];
const rank = t => first.includes(t.slug) ? first.indexOf(t.slug) - 9 : chapters.indexOf(t.chapter);
export const inOrder = list => [...list].sort((a, b) => rank(a) - rank(b));

export function prompt(list, engine, fps) {
  const steps = inOrder(list), heavy = steps.filter(t => t.cost === 'High').map(t => t.name);
  return [
    `Improve the graphics of my game${engine ? `. It is made with ${engine}` : ''}. Keep it at ${fps} frames per second.`,
    steps.length > 1
      ? `Work through these ${steps.length} steps in order, one at a time. Before each step take a screenshot. Make only that change, take the same screenshot again, show me both and wait for my answer.`
      : 'Take a screenshot first. Make only this change, take the same screenshot again and show me both.',
    ...steps.map((t, i) => [`${i + 1}. ${t.name}`, `What looks wrong: ${t.sees}`, `Do this: ${t.ask}`, engine && `In ${engine}: ${t.engines[engine]}`, `Watch out: ${t.watch}`].filter(Boolean).join('\n')),
    heavy.length && `These cost the most, so give each one a setting to switch it off: ${heavy.join(', ')}.`,
    'If a step makes the picture worse or the game too slow, undo it and tell me why.',
  ].filter(Boolean).join('\n\n');
}
