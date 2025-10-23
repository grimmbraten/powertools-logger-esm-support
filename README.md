# AWS Lambda Powertools Logger ESM Support

When bumping from version 2.27 to 2.28 of `@aws-lambda-powertools/logger`, ESM support was broken. This repository contains minimal repros for both versions to demonstrate the issue.

## ESM Supported in 2.27

```shell
cd 2.27
pnpm install
pnpm build
pnpm test

> 2.27@1.0.0 test powertools-logger-esm-support/2.27
> node dist/main.js

{"level":"INFO","message":"hello from logger version 2.27","timestamp":"2025-10-23T07:44:34.779Z","service":"2.27","sampling_rate":0}
```

## ESM Not Supported in 2.28

```shell
cd 2.28
pnpm install
pnpm build
pnpm test

> 2.28@1.0.0 test powertools-logger-esm-support/2.28
> node dist/main.js

file:///powertools-logger-esm-support/2.28/dist/main.js:11
  throw Error('Dynamic require of "' + x + '" is not supported');
        ^

Error: Dynamic require of "async_hooks" is not supported
    at file:///powertools-logger-esm-support/2.28/dist/main.js:11:9
    at node_modules/.pnpm/@aws+lambda-invoke-store@0.1.0/node_modules/@aws/lambda-invoke-store/dist/invoke-store.js (file:///powertools-logger-esm-support/2.28/dist/main.js:39:25)
    at __require2 (file:///powertools-logger-esm-support/2.28/dist/main.js:14:50)
    at file:///powertools-logger-esm-support/2.28/dist/main.js:875:42
    at ModuleJob.run (node:internal/modules/esm/module_job:345:25)
    at async onImport.tracePromise.__proto__ (node:internal/modules/esm/loader:651:26)
    at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:117:5)
```
