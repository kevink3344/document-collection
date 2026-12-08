/**
 * "Other" answers are stored as `__DCP_OTHER__::<typed text>` so the option and
 * the free text travel together. That prefix is an internal encoding and must
 * never reach the UI — always render choice values through `formatChoiceAnswer`.
 */
export const OTHER_RESPONSE_PREFIX = '__DCP_OTHER__::'

export function isOtherResponse(value: string): boolean {
  return value.startsWith(OTHER_RESPONSE_PREFIX)
}

/** The user-typed text behind an "Other" answer (empty string for plain options). */
export function decodeOtherResponse(value: string): string {
  return isOtherResponse(value) ? value.slice(OTHER_RESPONSE_PREFIX.length) : ''
}

/**
 * Display form of a choice answer: `Other` for a blank "Other" selection,
 * `Other: <text>` once text was typed, and the option itself otherwise.
 */
export function formatChoiceAnswer(value: string): string {
  if (!isOtherResponse(value)) return value
  const text = decodeOtherResponse(value).trim()
  return text ? `Other: ${text}` : 'Other'
}
