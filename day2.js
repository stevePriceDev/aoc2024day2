import fs from 'fs';

const input = fs.readFileSync('./day2input.txt', 'utf8').trim();
// const input = `
// 7 6 4 2 1
// 1 2 7 8 9
// 9 7 6 2 1
// 1 3 2 4 5
// 8 6 4 4 1
// 1 3 6 7 9
// `.trim();

const parseLevels = report => report.split(' ').map(Number);

const isSafe = levels => {
  if (levels.length < 2) return true;
  
  let increasing = false;
  let decreasing = false;

  for (let i = 0; i < levels.length - 1; i++) {
    const diff = levels[i] - levels[i + 1];
    if (diff === 0 || Math.abs(diff) < 1 || Math.abs(diff) > 3) return false;
    if (diff < 0) increasing = true;
    else decreasing = true;
    if (increasing && decreasing) return false;
  }
  return true;
}

const checkPart1 = report => !isSafe(parseLevels(report));

const checkPart2 = report => {
  const levels = parseLevels(report);
  if (isSafe(levels)) return false;
  return !levels.some((_, i) => isSafe(levels.filter((_, idx) => idx !== i)));
}

const reports = input.split('\n').filter(line => line !== '');
const safeReports1 = reports.filter(report => !checkPart1(report)).length;
const safeReports2 = reports.filter(report => !checkPart2(report)).length;

console.log('Part 1:', safeReports1);
console.log('Part 2:', safeReports2);