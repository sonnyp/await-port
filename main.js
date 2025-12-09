import { Socket } from "node:net";
import { setTimeout } from "node:timers/promises";
import { once } from "node:events";

export async function isPortOpen(port) {
  const sock = new Socket();
  sock.connect({ port });

  try {
    await once(sock, "connect");
  } catch {
    return false;
  }
  process.nextTick(() => {
    sock.destroy();
  });
  return true;
}

export async function promisePortOpen(port) {
  if (await isPortOpen(port)) {
    return;
  }

  await setTimeout(1000);
  await isPortOpen(port);
}

export async function promisePortClose(port) {
  if (!(await isPortOpen(port))) {
    return;
  }

  await setTimeout(1000);
  await isPortOpen(port);
}
