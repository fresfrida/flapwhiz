import type { RunResult } from '../../shared/types.ts'

/**
 * Single call site for a finished run. Brief 02 adds saving the score here.
 * For now nothing is saved, and the UI does not claim it is.
 */
export function onRunEnd(result: RunResult): void {
  void result
}
