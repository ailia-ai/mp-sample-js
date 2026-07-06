# MotionPortrait JavaScript Sample

## How to install the sample

### 1. Quick start

Place the `mp-sample-js` directory as the `DocumentRoot` of your web server.

Users can then access it at:

```
http://xxx/mpavatar/
```

### 2. Locate in another directory

If you place the `mp-sample-js` directory somewhere other than `DocumentRoot`,
modify the following line in `mpavatar/js/mp_config.js`:

```js
"documentPath" : "/mpavatar/"
```
