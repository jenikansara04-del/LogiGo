import { useContext } from 'react'
import { ActionContext } from '../context/actionContext.js'

/** Returns run(action): performs a CTA action described in src/data/content.js. */
export function useAction() {
  const run = useContext(ActionContext)
  if (!run) throw new Error('useAction must be used inside <ActionProvider>')
  return run
}
