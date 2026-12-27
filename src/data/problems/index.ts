import { ProblemHandout } from '../../types';
import { PROBLEMS_PART_1 } from './problemsPart1';
import { PROBLEMS_PART_2 } from './problemsPart2';
import { PROBLEMS_PART_3 } from './problemsPart3';

export const ALL_PROBLEMS: ProblemHandout[] = [
  ...PROBLEMS_PART_1,
  ...PROBLEMS_PART_2,
  ...PROBLEMS_PART_3,
];

export const PROBLEM_MAP: Record<number, ProblemHandout> = Object.fromEntries(
  ALL_PROBLEMS.map((p) => [p.id, p])
);

export function getProblemById(id: number): ProblemHandout | undefined {
  return PROBLEM_MAP[id];
}
