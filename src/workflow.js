// Pure state machine: no network side effects are possible from this simulation.
export function transition(state, event) {
  if (event === 'RESET') return 'idle';
  if (state === 'idle' && event === 'START') return 'collect';
  if (state === 'complete' && event === 'START') return 'collect';
  if (state === 'collect' && event === 'NEXT') return 'analyze';
  if (state === 'analyze' && event === 'NEXT') return 'review';
  if (state === 'review' && event === 'APPROVE') return 'complete';
  return state;
}
