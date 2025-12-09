import { test } from "node:test";
import { setTimeout } from "node:timers/promises";
import { createServer } from "node:net";
import { once } from "node:events";

import { isPortOpen, promisePortOpen, promisePortClose } from "./main.js";

test("isPortOpen", async (t) => {
  const port = 2938;

  t.assert.equal(await isPortOpen(port), false);

  const server = createServer();
  server.listen(port);
  await once(server, "listening");

  t.assert.equal(await isPortOpen(port), true);
  server.close();
  await once(server, "close");

  t.assert.equal(await isPortOpen(port), false);
});

test("promisePortOpen", async (t) => {
  const port = 2939;
  let is_resolved = false;

  const promise = promisePortOpen(port);
  promise.finally(() => (is_resolved = true));

  t.assert.equal(is_resolved, false);

  await setTimeout(500);
  t.assert.equal(is_resolved, false);

  const server = createServer();
  server.listen(port);
  await once(server, "listening");

  await promise;
  t.assert.equal(is_resolved, true);

  server.close();
  await once(server, "close");
});

test("promisePortClose", async (t) => {
  const port = 2940;
  let is_resolved = false;

  const server = createServer();
  server.listen(port);
  await once(server, "listening");

  const promise = promisePortClose(port);
  promise.finally(() => (is_resolved = true));

  t.assert.equal(is_resolved, false);

  await setTimeout(1000);
  t.assert.equal(is_resolved, false);

  server.close();
  await once(server, "close");

  await promise;
  t.assert.equal(is_resolved, true);
});
