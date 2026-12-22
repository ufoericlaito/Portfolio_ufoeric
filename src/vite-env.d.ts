/// <reference types="vite/client" />

// Some legacy media files use uppercase extensions.
declare module '*.GIF' {
  const src: string;
  export default src;
}
declare module '*.JPG' {
  const src: string;
  export default src;
}
