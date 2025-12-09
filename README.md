# promise-port

**await on ports**

If this doesn't do what you need checkout [wait-port](https://www.npmjs.com/package/wait-port) and [wait-on](https://www.npmjs.com/package/wait-on).

`promise-port` is tiny, has no dependencies and no CLI.

```sh
npm install promise-port
```

## API

### `waitPortOpen`

```js
import { waitPortOpen } from 'promise-port';

// port 8080 in unknown state
await waitPortOpen(8080);
// port 8080 is open
```

### `waitPortClose`

```js
import { waitPortClose } from 'promise-port';

// port 8080 in unknown state
await waitPortClose(8080);
// port 8080 is closed
```

### `isPortOpen`

Returns `true` if the port is open (can be connected to), `false` otherwise.

```js
import { isPortOpen } from 'promise-port';

console.log(await isPortOpen(8080)); // true or false
```
