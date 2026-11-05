/**
 * Sanitize a value before it is interpolated into a PostgREST `.or()` filter.
 * The Supabase client parameterizes `.eq()` / `.in()`. `.or()` is a raw filter string,
 * so commas, wildcards, and quotes must not reach it.
 */
export function sanitizeProjectNameSearch(raw: string): string {
  return raw
    .trim()
    .slice(0, 100)
    .replace(/[%_\\(),'"]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
