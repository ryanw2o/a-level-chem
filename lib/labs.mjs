// The 12 interactive practicals. The code for each is in src/labs-a.js (1 to 3), labs-b.js (4 to 6), labs-c.js (7 to 9) or labs-d.js (10 to 12).

export const labs = [
  [1, 'Make a standard solution and titrate it', 'Weigh, dissolve and make up to the line. Then titrate one drop at a time and read the burette.'],
  [2, 'Measure an enthalpy change', 'React zinc with copper sulfate, take temperatures, and extrapolate to correct for heat loss.'],
  [3, 'See how temperature changes rate', 'Watch the cross disappear at different temperatures and find the activation energy.'],
  [4, 'Identify unknown ions', 'Three mystery solutions and a shelf of reagents. Watch out for results that mislead you.'],
  [5, 'Distil a product from a reaction', 'Make cyclohexene, control the heat, then separate, dry and redistil it.'],
  [6, 'Test for organic functional groups', 'Seven bottles have lost their labels. Work out which is which.'],
  [7, 'Measure rate in two ways', 'Run an iodine clock to find orders, and collect gas to find an initial rate.'],
  [8, 'Measure the EMF of cells', 'Build cells from different metals and find an unknown electrode potential.'],
  [9, 'Plot a pH curve', 'Calibrate a pH meter, titrate a mystery weak acid and find its pKa.'],
  [10, 'Make and purify aspirin', 'Recrystallise it, take a melting point and work out the yield.'],
  [11, 'Identify transition metal ions', 'Use sodium hydroxide, ammonia and sodium carbonate to label four solutions.'],
  [12, 'Separate a mixture by TLC', 'Run a plate, find the spots under UV and measure Rf values.'],
].map(([n, title, desc]) => ({ n, id: 'lab' + n, file: `lab-${n}.html`, title, desc, js: `labs-${'abcd'[(n - 1) / 3 | 0]}.js` }));
