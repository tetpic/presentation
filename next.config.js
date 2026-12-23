const { PHASE_DEVELOPMENT_SERVER } = require("next/constants");

/** @type {import('next').NextConfig} */
module.exports = (phase) => {
  if (phase !== PHASE_DEVELOPMENT_SERVER) return {};

  // A previously cached HTML page may never run the new client bundle.
  // Serve a replacement at the original worker URL during development only.
  return {
    async rewrites() {
      return {
        beforeFiles: [{ source: "/sw.js", destination: "/dev-sw.js" }],
      };
    },
  };
};
