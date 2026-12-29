// Ranks and badges for the labs. Shared by the pages and the browser code (src/lab-game.js reads window.GAME).
export const GAME = {
  ranks: [[0, 'New starter'], [150, 'Lab assistant'], [400, 'Technician'], [700, 'Analyst'], [950, 'Senior chemist'], [1150, 'Head of lab']],
  badges: {
    b1: [1, 'Dead on', 'Find the acid concentration to within 0.5%'], b2: [2, 'Perfect fit', 'Fit the cooling line to within 0.4 °C of every point'], b3: [3, 'Quick eye', 'Stop the clock within 4% of the right moment, three times'],
    b4: [4, 'Detective', 'Identify all three solutions on your first try'], b5: [5, 'Steady heat', 'Collect the product without ever overheating'], b6: [6, 'Label maker', 'Label all seven bottles on your first check'],
    b7: [7, 'On a tangent', 'Draw the tangent to within 4%'], b8: [8, 'Bright spark', 'Build the cells with no wrong moves'], b9: [9, 'Smooth curve', 'Plot the steep part in small steps on your first run'],
    b10: [10, 'Crystal clear', 'Use the least hot solvent that works'], b11: [11, 'True colours', 'Label all four solutions on your first check'], b12: [12, 'Sharp ruler', 'Measure both distances to within half a millimetre'],
    roll: [0, 'On a roll', 'Get 10 in a row right in any lab'], clean: [0, 'Flawless', 'Finish any lab with everything right first time'], all: [0, 'Full set', 'Finish all 12 labs'],
  },
};
