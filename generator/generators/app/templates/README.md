# UI5 Application <%= namespace %>

Insert the purpose of this project and some interesting info here...

## Description

This app demonstrates a TypeScript setup for developing UI5 applications. The central entry point for all information about using TypeScript with UI5 is at [https://sap.github.io/ui5-typescript](https://sap.github.io/ui5-typescript).

**The template is inspired by the [`SAP-samples/ui5-typescript-helloworld`](https://github.com/SAP-samples/ui5-typescript-helloworld) project which also contains [a detailed step-by-step guide](https://github.com/SAP-samples/ui5-typescript-helloworld/blob/main/step-by-step.md). It explains how this setup is created and how all the bits and pieces fit together.**

<% if (viewType === "TSX") { %>

## TSX views

The views in `webapp/view/*.tsx` extend `sap/ui/core/mvc/View` and use `@ui5-community/jsx-runtime`, not React. JSX creates UI5 controls directly. The existing controllers, bindings, formatters, and view-local control IDs are retained.

TypeScript's `jsx` and `jsxImportSource` options enable JSX typing. The shared `config-ui5-tooling-transpile` configuration in `ui5.yaml` enables the automatic JSX transform for both builds and the development server. `ui5-coverage.yaml` enables the same transform with coverage instrumentation. Keep `@babel/plugin-transform-react-jsx` on major version 7; no `.babelrc` is needed.

If you workspace-link the runtime's TypeScript sources, add `transpileDependencies: true` alongside `transformJSX` in both YAML files' shared transpile configurations. This is not needed for the installed, prebuilt runtime package.

The build includes `ui5.community.jsx.runtime`. For CDN deployment, deploy `dist/resources/ui5/community/jsx/runtime/` along with the app: `index-cdn.html` points the runtime's resource root to `./resources/ui5/community/jsx/runtime/`. Adjust that root if you deploy the runtime modules elsewhere.

<% } %>## Requirements

Either [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/) for dependency management.

## Preparation

Use `npm` (or `yarn`) to install the dependencies:

```sh
npm install
```

(To use yarn, just do `yarn` instead.)

## Run the App

Execute the following command to run the app locally for development in watch mode (the browser reloads the app automatically when there are changes in the source code):

```sh
npm start
```

As shown in the terminal after executing this command, the app is then running on http://localhost:8080/index.html. A browser window with this URL should automatically open.

(When using yarn, do `yarn start` instead. Also for all commands below, you can just replace `npm` by `yarn` in this case.)

## Debug the App

In the browser, you can directly debug the original TypeScript code, which is supplied via sourcemaps (need to be enabled in the browser's developer console if it does not work straight away). If the browser doesn't automatically jump to the TypeScript code when setting breakpoints, use e.g. `Ctrl`/`Cmd` + `P` in Chrome to open the `*.ts` file you want to debug.

## Build the App

### Unoptimized (but quick)

Execute the following command to build the project and get an app that can be deployed:

```sh
npm run build
```

The result is placed into the `dist` folder. To start the generated package, just run

```sh
npm run start:dist
```

Note that `index.html` still loads the UI5 framework from the relative URL `resources/...`, which does not physically exist, but is only provided dynamically by the UI5 CLI. So for an actual deployment you should change this URL to either [the CDN](https://sdk.openui5.org/#/topic/2d3eb2f322ea4a82983c1c62a33ec4ae) or your local deployment of UI5.

(When using yarn, do `yarn build` and `yarn start:dist` instead.)

### Optimized

For an optimized self-contained build (takes longer because the UI5 resources are built, too), do:

```sh
npm run build:opt
```

To start the generated package, again just run:

```sh
npm run start:dist
```

In this case, all UI5 framework resources are also available within the `dist` folder, so the folder can be deployed as-is to any static web server, without changing the bootstrap URL.

With the self-contained build, the bootstrap URL in `index.html` has already been modified to load the newly created `sap-ui-custom.js` for bootstrapping, which contains all app resources as well as all needed UI5 JavaScript resources. Most UI5 resources inside the `dist` folder are for this reason actually **not** needed to run the app. Only the non-JS-files, like translation texts and CSS files, are used and must also be deployed. (Only when for some reason JS files are missing from the optimized self-contained bundle, they are also loaded separately.)

(When using yarn, do `yarn build:opt` and `yarn start:dist` instead.)

## Test the App

### Run the Tests

To run all tests, do:

```sh
npm test
```

This includes linting and running the unit and integration tests headless with code coverage, using [ui5-test-runner](https://www.npmjs.com/package/ui5-test-runner). It starts its own server with code instrumentation on port 8081 (`npm run start-coverage`), so it does not interfere with a development server you may have running via `npm start`. After the tests have completed, the task ends, so this can be used for automated tests in a continuous integration scenario. The coverage report can be found in `coverage/lcov-report/index.html`, the test report in `report/report.html`.

The tests are executed in a Chrome browser controlled by [puppeteer](https://pptr.dev/). As this project disables npm install scripts (see `.npmrc`), the browser is not downloaded during `npm install`, but by the `test-browser` script, which is run automatically before the tests (it does nothing when the browser is already present).

To run the tests against an already running server, use:

- `npm run test-runner` while `npm start` is running (without coverage)
- `npm run test-runner-coverage` while `npm run start-coverage` is running (with coverage)

### Run Specific Tests Manually

You can manually open test pages by running `npm start` and then opening one of the following URLs in your browser:
<% if (lt1_124_0) { %>

- Unit tests: http://localhost:8080/test/unit/unitTests.qunit.html
- Integration tests: http://localhost:8080/test/integration/opaTests.qunit.html
- Both kinds of tests: http://localhost:8080/test/testsuite.qunit.html
  <% } else { %>
- Unit tests: http://localhost:8080/test/Test.qunit.html?testsuite=test-resources/<%= appURI %>/testsuite.qunit&test=unit/unitTests
- Integration tests: http://localhost:8080/test/Test.qunit.html?testsuite=test-resources/<%= appURI %>/testsuite.qunit&test=integration/opaTests
- Both kinds of tests: http://localhost:8080/test-resources/sap/ui/qunit/testrunner.html?testpage=%2Ftest%2Ftestsuite.qunit.html&autostart=true
  <% } %>

### Check the Code

Do the following to run a TypeScript check:

```sh
npm run ts-typecheck
```

This checks the application code for any type errors (but will also complain in case of fundamental syntax issues which break the parsing).

To lint the TypeScript code, do:

```sh
npm run lint
```

## License

This project is licensed under the Apache Software License, version 2.0 except as noted otherwise in the [LICENSE](LICENSE) file.
