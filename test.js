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

async function isResolved(promise) {
  return await Promise.race([
    setTimeout(0, false),
    promise.then(
      () => true,
      () => false,
    ),
  ]);
}

test("promisePortOpen", async (t) => {
  const port = 2939;

  const promise = promisePortOpen(port);

  t.assert.equal(await isResolved(promise), false);

  await setTimeout(1000);
  t.assert.equal(await isResolved(promise), false);

  const server = createServer();
  server.listen(port);
  await once(server, "listening");

  await promise;
  t.assert.equal(await isResolved(promise), true);

  server.close();
  await once(server, "close");
});

test("promisePortClose", async (t) => {
  const port = 2940;

  const server = createServer();
  server.listen(port);
  await once(server, "listening");

  const promise = promisePortClose(port);

  t.assert.equal(await isResolved(promise), false);

  await setTimeout(1000);
  t.assert.equal(await isResolved(promise), false);

  server.close();
  await once(server, "close");

  await promise;
  t.assert.equal(await isResolved(promise), true);
});
