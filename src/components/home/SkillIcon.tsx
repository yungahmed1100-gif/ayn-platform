/** Line icons for the skills strip (24px grid, 1.75 stroke, currentColor). Decorative. */
export type Skill = "listen" | "speak" | "read" | "write" | "review";

const PATHS: Record<Skill, readonly string[]> = {
  listen: ["M3 14v-2a9 9 0 0 1 18 0v2", "M21 16a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2z", "M3 16a2 2 0 0 0 2 2h1v-6H5a2 2 0 0 0-2 2z"],
  speak: ["M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z", "M5 11a7 7 0 0 0 14 0", "M12 18v3"],
  read: ["M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z", "M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"],
  write: ["M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4z", "M14 6l3 3"],
  review: ["M3 12a9 9 0 1 0 3-6.7", "M3 4v5h5"],
};

export function SkillIcon({ name }: { name: Skill }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
