# Steps to replicate the HMR issue with assetPrefix

Issue: https://github.com/vercel/next.js/issues/84232

Please note that these steps contain some Windows-specific commands.
If you want to run it on Mac or Linux, please adjust accordingly.

### mkcert

https://github.com/FiloSottile/mkcert#windows

```bash
choco install mkcert
mkcert -install
```

### hosts

Add the following line to the hosts file:

```bash
127.0.0.1 next.dev
```

### Nginx

Run the nginx with the provided config.

On Windows, just run the nginx.exe

The `nginx` folder contains the current stable 1.28.0 version of nginx with default files.

Modified:

- `nginx.conf`

Added:

- `proxy_normal_params`
- `proxy_static_params`
- `locations`
- `ssl` folder (Certs by mkcert, It will expire on 24 December 2027)

It will run on https://next.dev:8888

### Next.js app

Install and run:

```
npm install
npm run dev:nginx
```

It will run on http://localhost:3300

### Browser

Open Chrome. And open the DevTools. Go to the Network tab.

Open the page in the browser:

- https://next.dev:8888
- https://next.dev:8888/hello

Check the webpack-hmr call. It's pending and its state is "Stalled".

### More checks

In a git bash, run the following:

```bash
npx wscat -n -o https://next.dev:8888 -c "wss://next.dev:8888/app1/20250924.1/_next/webpack-hmr?page=/hello"

npx wscat -n -c "ws://127.0.0.1:3300/_next/webpack-hmr?page=/hello"

curl --http1.1 -i -N -H "Connection: Upgrade" -H "Upgrade: websocket" -H "Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==" -H "Sec-WebSocket-Version: 13" http://127.0.0.1:3300/_next/webpack-hmr
```

It will hang until you cancel these commands.


## Check it without the `assetPrefix`

Run it:

```bash
npm run dev
```

It will run on http://localhost:3300 , but it does not have `assetPrefix` set.

### Browser

Open Chrome. And open the DevTools. Go to the Network tab.

Open the page in the browser:

- https://next.dev:8888
- https://next.dev:8888/hello

Check the webpack-hmr call. It has a `101 Switching Protocols` response.

```bash
npx wscat -n -o https://next.dev:8888 -c "wss://next.dev:8888/_next/webpack-hmr?page=/hello"

npx wscat -n -c "ws://127.0.0.1:3300/_next/webpack-hmr?page=/hello"

curl --http1.1 -i -N -H "Connection: Upgrade" -H "Upgrade: websocket" -H "Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==" -H "Sec-WebSocket-Version: 13" http://127.0.0.1:3300/_next/webpack-hmr
```

Both work instantly and get `HTTP/1.1 101 Switching Protocols` response.
