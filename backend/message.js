// Keep a message as one line. Remove outer spaces and shorten runs of spaces.
export function cleanMessage(value) {
  if (typeof value !== 'string') return ''
  return value.trim().replace(/\s+/gu, ' ')
}
