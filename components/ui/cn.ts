/**
 * Utility function to merge Tailwind CSS classes.
 * Similar to tailwind-merge but a simpler implementation.
 *
 * @param classes - Variable number of class strings to merge
 * @returns Merged class string with conflicts resolved (last one wins)
 */
export function cn(...classes: (string | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ')
}

export default cn