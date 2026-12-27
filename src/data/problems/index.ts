import { ProblemHandout } from '../../types';
import { BATCH_01_PROBLEMS } from './batch01';
import { BATCH_02_PROBLEMS } from './batch02';
import { BATCH_03_PROBLEMS } from './batch03';
import { BATCH_04_PROBLEMS } from './batch04';
import { BATCH_05_PROBLEMS } from './batch05';
import { BATCH_06_PROBLEMS } from './batch06';
import { PROBLEMS_PART_1 } from './problemsPart1';
import { PROBLEMS_PART_2 } from './problemsPart2';
import { PROBLEMS_PART_3 } from './problemsPart3';

export const ALL_PROBLEMS: ProblemHandout[] = [
  ...PROBLEMS_PART_1,
  ...PROBLEMS_PART_2,
  ...PROBLEMS_PART_3,
  ...BATCH_01_PROBLEMS,
  ...BATCH_02_PROBLEMS,
  ...BATCH_03_PROBLEMS,
  ...BATCH_04_PROBLEMS,
  ...BATCH_05_PROBLEMS,
  ...BATCH_06_PROBLEMS,
];

export const PROBLEM_MAP: Record<number, ProblemHandout> = Object.fromEntries(
  ALL_PROBLEMS.map((p) => [p.id, p])
);

export function getProblemById(id: number): ProblemHandout | undefined {
  return PROBLEM_MAP[id];
}
