/**
 * Ambient type declarations for Vite's ?raw import suffix.
 *
 * `import source from "./file.tsx?raw"` gives the file contents as
 * a string at build time. Vite handles this at runtime; TypeScript
 * needs this declaration to accept the `?raw` query string on an
 * otherwise valid module path.
 *
 * Used by docs/src/pages/LoginDocs.tsx and SignupDocs.tsx to inline
 * the real component source for the "Copy the source" block.
 */

declare module "*?raw" {
  const content: string;
  export default content;
}