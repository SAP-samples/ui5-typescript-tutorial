# Exercise 1 - Create And Run Your Application

In this exercise, you will create a UI5 TypeScript application from scratch and run it.

## Exercise 1.1 - Create Your Application With Yeoman

The first step is using the UI5 TypeScript application template available within the Easy UI5 Generator. Inside an (empty) directory of your choice, enter this command into the console:

```sh
yo easy-ui5 SAP-samples/ui5-typescript-tutorial --skipNested
```

> :information_source: To keep this tutorial stable, a frozen copy of the official generator for UI5 TypeScript applications is used. The official generator continuously evolves and we don't want to keep updating this tutorial. With Easy UI5 Generator `3.6.2` it is possible to fetch a generator directly from a GitHub repository. This ensures a stable baseline for the tutorial. When starting new productive projects, it is highly recommended to use the official generator via: `yo easy-ui5 ts-app`.

> :information_source: The `--skipNested` option keeps the project compact and focused on what this tutorial explains. By default, the application template runs an additional, "nested" generator that sets up end-to-end testing with [wdi5](https://ui5-community.github.io/wdi5/) (in `webapp/test/e2e`, with many further dependencies). This is useful for real projects, but not covered by this tutorial, so we skip it. If you forget the option, Easy UI5 versions up to `3.11.0` fail with the error *"Cannot read properties of undefined (reading 'find')"* - in this case simply run the command again with the option.

Now Yeoman will ask you several questions necessary to create your application. The questions and recommended answers (just press `Enter` to confirm the defaults) are:

```sh
? Enter your application id (namespace)? com.myorg.myapp
? Which framework do you want to use? OpenUI5
? Which framework version do you want to use? <highest available version>
? Which view syntax do you want to use? XML
? Who is the author of the application? <Your Name>
? Would you like to create a new directory for the application? Yes
? Would you like to initialize a local git repository for the application? Yes
```

For the author, the generator proposes the name from your git configuration. If none is configured, it proposes `UI5 Developer` - you can type your name or just confirm.

For the view syntax, make sure to choose `XML` (the default): the alternative `TSX` syntax for writing views in TypeScript is still in incubation and not covered by this tutorial.

The sample sources of this tutorial use UI5 version 1.148.11, a patch of the long-term maintenance version 1.148. The generator proposes the highest available version, which is usually newer than that. Using it is fine: the tutorial works the same way.

> :information_source: When you compare your project with the sample sources, the UI5 version is the main expected difference. It appears in `ui5.yaml`, `ui5-dist.yaml` and `ui5-coverage.yaml` (`framework` > `version`), in `webapp/manifest.json` (`minUI5Version`), in `package.json` (the version of the `@openui5/types` dev dependency), in the CDN URL in `webapp/index-cdn.html` (see below), and in the generator settings stored in `.yo-rc.json`. Apart from that, the author name and the exact versions recorded in `package-lock.json`, your project should look the same as the [sample sources](com.myorg.myapp).

After answering all questions, Yeoman runs `npm install` in the application directory. This can take a while.

> :information_source: At the end, `npm install` usually reports a number of "vulnerabilities" in the installed packages. These are found in the development tooling (not in the application code delivered to the browser) and you can ignore them for this tutorial. Do not run `npm audit fix --force`, as it may install incompatible versions of the tooling.

## Exercise 1.2 - Open Your Application and Understand its Structure

Switch into the new folder `com.myorg.myapp` and open this folder in the editor of your choice (e.g. [Visual Studio Code](https://code.visualstudio.com/)).

```sh
cd com.myorg.myapp
code .
```

> :warning: **Remark:** make sure to open the folder `com.myorg.myapp` in the editor, not the folder above! Otherwise there may be e.g. errors indicating that `tsconfig.json` was not found!

In the project root of the UI5 TypeScript application you will find `package.json` and `ui5.yaml` which indicates that this is a UI5 application project and the `tsconfig.json` file, which contains the configuration for the TypeScript compiler.

In the `webapp` folder, instead of a `Component.js`, you will find a TypeScript file named `Component.ts` next to the manifest, which is the main component of the application. As usual, the controllers are - also `*.ts` files - in the `controller` subfolder:

```sh
project-root
\- webapp
   \- controller
   \- [...]
   \- test
      \- integration
      \- unit
      \- [...]
   \- view
   \- Component.ts
   \- index-cdn.html
   \- index.html
   \- manifest.json
\- [...]
\- package.json
\- README.md
\- tsconfig.json
\- ui5.yaml
```

Because `index.html` references the UI5 framework via relative local URL, which is served by the UI5 development server (i.e. many single files are loaded, which affects performance), you can use `index-cdn.html` for pure application development. This file loads UI5 from the global content delivery network.

The generator writes the exact UI5 version into the CDN URL in `webapp/index-cdn.html` (e.g. `https://sdk.openui5.org/1.154.0/resources/sap-ui-core.js`). The sample sources of this tutorial use a *patch-level independent* URL instead (`https://sdk.openui5.org/1.148/resources/sap-ui-core.js`), which always delivers the latest patch of UI5 1.148. Such URLs are only available for long-term maintenance versions. You do not need to change the URL in your project - both variants work.

> :tada: **NEW**: The TypeScript transpilation now happens on-the-fly within the UI5 development server (done by the [`ui5-tooling-transpile-middleware`](https://www.npmjs.com/package/ui5-tooling-transpile), which is configured in `ui5.yaml`), hence the applications sources can be maintained directly in the `webapp` folder despite the need to transform them before being served to the browser. This middleware not only transpiles TypeScript to JavaScript, but also modern JavaScript syntax using ES6 classes and modules to the respective UI5 APIs needed by the UI5 runtime (`SomeClass.extend(...)` to define classes and `sap.ui.define(...)`/`sap.ui.require(...)` to load dependencies). This transformation is done by the [`babel-plugin-transform-modules-ui5`](https://github.com/ui5-community/babel-plugin-transform-modules-ui5) package. `ui5-tooling-transpile` has been provided in the second half of 2022.

> :tada: **NEW**: The template now also contains the setup for unit tests (QUnit) and integration tests (OPA) (since June 2023).

> :tada: **NEW**: It is not visible here, as we are using the `@openui5/types` type definitions, but when choosing SAPUI5 as framework, you will see that those type definitions have been renamed from `@sapui5/ts-types-esm` to `@sapui5/types` with version 1.113 (April 2023). Same for `@openui5/ts-types-esm` -> `@openui5/types`.

> :tada: **NEW**: In [`Component.ts`](./com.myorg.myapp/webapp/Component.ts) you can see that using the `sap.ui.Device` object now works as one would expect, by importing it with `import Device from "sap/ui/Device";` and accessing the members on the imported object like `Device.support.touch`. This is implemented since version 1.115.0 (June 2023).

More details about the project, the project structure and how to use this project can be found in the project root in the `README.md` file.

## Exercise 1.3 - Running Your Project

To get an impression of the initial application, just run it with the following command (executed within the `com.myorg.myapp` directory):

```sh
npm start
```

This runs the UI5 development server, which internally transpiles the TypeScript sources to JavaScript on-the-fly when served to the browser via the [`ui5-tooling-transpile`](https://www.npmjs.com/package/ui5-tooling-transpile) tooling extension.

The `npm start` script above opens your default browser to run the application. While the development server is running you can now modify the application code in your editor and directly see the changes once you saved them. This happens because the UI5 application project makes use of the [`ui5-middleware-livereload`](https://www.npmjs.com/package/ui5-middleware-livereload) which triggers a reload of the browser window whenever resources have been changed.

For a faster reload performance, you can open [http://localhost:8080/index-cdn.html](http://localhost:8080/index-cdn.html) instead of the `index.html` file opened by default. This HTML page loads the bundled resources of the UI5 framework from CDN instead of loading the development sources from the local dependencies.

As long as you do not stop the `npm start` script (and unless `ui5.yaml` has been modified or dependencies have been added in the `package.json`, which requires a restart), you will automatically see the updated app after doing the subsequent exercises.

## Exercise 1.4 - (OPTIONAL) Running the Tests

The project already contains basic tests (unit and integration tests) and has the [UI5 Test Runner](https://www.npmjs.com/package/ui5-test-runner) set up, which executes them in a headless browser (no user interface) and measures the code coverage. Together with linting (see below), you can run all of this with the following terminal command:

```sh
npm test
```

The tests run in a Chrome browser controlled by [Puppeteer](https://pptr.dev/). When you run the tests for the first time, this browser is downloaded automatically (once per machine; it needs a few hundred MB of disk space), so the first run takes a bit longer.

> :information_source: The test run starts its own development server on port 8081 (`npm run start-coverage`, configured in `ui5-coverage.yaml`). It serves the application code with additional instrumentation for measuring the code coverage. As it uses a different port, you can keep the regular development server (`npm start`, port 8080) running while running the tests. The test server is stopped automatically after the test run.

After the run, the console shows the test results and a code coverage summary. More detailed reports are created in the project:
- `report/report.html`: the test report, including screenshots taken during the integration test
- `coverage/lcov-report/index.html`: the code coverage report (you can e.g. just drag&drop the file to your browser)

If a test fails or the code coverage falls below the thresholds configured in the `test-ui5` script in `package.json` (50%), `npm test` fails.

You can also run the tests against the development server already running via `npm start` - this is faster as no additional server needs to be started, but does not measure the code coverage:

```sh
npm run test-runner
```

When you add the `--watch` option, the UI5 Test Runner keeps running after the tests, watches the `webapp` folder and re-runs the tests whenever you save a change (stop it with `Ctrl+C`):

```sh
npm run test-runner -- --watch
```

> :warning: Saving a file *while* a test run is still in progress can make the UI5 Test Runner hang (it then reports errors like `BROWSER_SCREENSHOT_FAILED` and no longer re-runs the tests). In this case, stop it with `Ctrl+C` and start it again.

Or just open [http://localhost:8080/test/testsuite.qunit.html](http://localhost:8080/test/testsuite.qunit.html) in your browser while `npm start` is running and click one of the listed test pages (or "Run All"), to see the tests running and what the OPA integration test is doing in the app. Thanks to the live reload of the development server, an open test page re-runs the tests whenever you save a change.

In addition to the tests, linting for the TypeScript code is set up with [ESLint](https://eslint.org/) and [typescript-eslint](https://typescript-eslint.io/) - configured in `eslint.config.mjs`. You can execute it separately with:

```sh
npm run lint
```

The project also contains the [UI5 linter](https://github.com/UI5/linter), which checks the code and configuration for UI5-specific issues like the usage of deprecated APIs. You can run it with:

```sh
npm run ui5lint
```

> :tada: **NEW**: In the 12/2026 update of this tutorial, the [Karma](https://karma-runner.github.io/) test runner used before has been replaced with the UI5 Test Runner, as Karma and its UI5 plugin `karma-ui5` are deprecated.

## Summary

Congratulations, you have created a UI5 application project using TypeScript from scratch and learned how the overall application structure looks and how the TypeScript-to-JavaScript transpilation works under the hood. You can now gather your first coding experience with UI5 and TypeScript. Let's go ahead and start developing the application further.

Continue to - [Exercise 2 - Create the Initial User Interface and Load Data](../ex2/README.md)
