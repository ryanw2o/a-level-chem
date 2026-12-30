// The two halves of the site. Chemistry is at the top level, so that links made before maths was added still work. Maths is in maths/.
export const CHEM = {
  id: 'c', name: 'Chemistry', dir: '', cls: '', board: 'AQA', owner: 'AQA', tagline: 'AQA A-Level Chemistry', needs: 'Took Combined Science?', search: 'Search topics, reactions, definitions',
  nav: [['topics.html', 'Topics'], ['bridging.html', 'Bridging'], ['flashcards.html', 'Flashcards'], ['practice.html', 'Tests'], ['labs.html', 'Labs'], ['tools.html', 'Tools']],
  foot: [['practicals.html', 'Required practicals'], ['data.html', 'Data and formulae']],
  note: 'An independent study site for AQA A-Level Chemistry (7405). It isn’t made, checked or endorsed by AQA. Practice questions are original, and past papers open on AQA’s own website.',
};
export const MATHS = {
  id: 'm', name: 'Maths', dir: 'maths/', cls: 'maths', board: 'Edexcel', owner: 'Pearson', tagline: 'Edexcel A-Level Maths', needs: 'Rusty on GCSE?', search: 'Search topics, methods, definitions',
  nav: [['topics.html', 'Topics'], ['bridging.html', 'Bridging'], ['flashcards.html', 'Flashcards'], ['practice.html', 'Tests'], ['labs.html', 'Labs'], ['tools.html', 'Tools']],
  foot: [['derivations.html', 'Derivations'], ['formulae.html', 'Formulae']],
  note: 'An independent study site for Pearson Edexcel A-Level Mathematics (9MA0). It isn’t made, checked or endorsed by Pearson. Practice questions are original, and past papers open on Pearson’s own website.',
};
