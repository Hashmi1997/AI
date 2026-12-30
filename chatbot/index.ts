console.log("Hello via Bun!");

import concurrently from "concurrently";

concurrently([
  {
    command: "bun run dev",
    name: "client",
    cwd: "./packages/client",
    prefixColor: "green",
  },
  {
    command: "bun run dev",
    name: "server",
    cwd: "./packages/server",
    prefixColor: "blue",
  },
]);
