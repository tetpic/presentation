export const contactEmail = "rabustes@gmail.com";
export const githubUrl = "https://github.com/tetpic";

export function emailLink(subject?: string) {
  return `mailto:${contactEmail}${subject ? "?subject=" + encodeURIComponent(subject) : ""}`;
}
