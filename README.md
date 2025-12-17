# Electron Builder Issue #9445 Repro

This is a repro for `electron-builder` [#9445](https://github.com/electron-userland/electron-builder/issues/9445).

## How to Repro

Run the following:

```shell
# Install Dependencies
$ npm install

# Package Application
$ npm run release:mac
```

You will get the following error:

```shell
⨯ Detected file "Contents/Resources/app.asar.unpacked/node_modules/@nx/nx-darwin-arm64/nx.darwin-arm64.node" that's the same in both x64 and arm64 builds and not covered by the x64ArchFiles rule: "undefined"  failedTask=build stackTrace=Error: Detected file "Contents/Resources/app.asar.unpacked/node_modules/@nx/nx-darwin-arm64/nx.darwin-arm64.node" that's the same in both x64 and arm64 builds and not covered by the x64ArchFiles rule: "undefined"
    at makeUniversalApp (/Users/johnwoodruff/dev/minimum-repro/node_modules/@electron/universal/src/index.ts:181:17)
    at processTicksAndRejections (node:internal/process/task_queues:105:5)
    at MacPackager.doPack (/Users/johnwoodruff/dev/minimum-repro/node_modules/app-builder-lib/src/macPackager.ts:188:9)
    at MacPackager.pack (/Users/johnwoodruff/dev/minimum-repro/node_modules/app-builder-lib/src/macPackager.ts:252:9)
    at Packager.doBuild (/Users/johnwoodruff/dev/minimum-repro/node_modules/app-builder-lib/src/packager.ts:519:11)
    at executeFinally (/Users/johnwoodruff/dev/minimum-repro/node_modules/builder-util/src/promise.ts:12:14)
    at Packager.build (/Users/johnwoodruff/dev/minimum-repro/node_modules/app-builder-lib/src/packager.ts:439:31)
    at executeFinally (/Users/johnwoodruff/dev/minimum-repro/node_modules/builder-util/src/promise.ts:12:14)
```
