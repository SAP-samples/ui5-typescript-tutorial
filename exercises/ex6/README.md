# Exercise 6 - Testing

In this exercise, you will adapt the QUnit and OPA5 tests which are provided with the template. The QUnit and the OPA5 tests are also written in TypeScript in order to benefit from syntax checks and code completion support.

The test content is structured in the following way:

```text
webapp/test
├── integration               // the OPA5 tests
|   ├── pages                 // user defined test pages folder
|   |   └── MainPage.ts       // - OPA5 test page for the Main view
|   ├── HelloJourney.ts       // the OPA5 test journey
|   └── opaTests.qunit.ts     // the OPA5 testsuite
├── unit
|   ├── controller            // user defined QUnit tests folder
|   |   └── Main.qunit.ts     // - QUnit test for the Main controller
|   └── unitTests.qunit.ts    // the QUnit testsuite
├── Test.qunit.html           // the generic test page
├── testsuite.qunit.html      // the general testsuite html page
└── testsuite.qunit.ts        // the general testsuite
```

The entry point of the test code is the `testsuite.qunit.html` which loads the `testsuite.qunit.ts`. Here the QUnit testsuite `unit/unitTests.qunit.ts` and the OPA5 testsuite `integration/opaTests.qunit.ts` are registered. These testsuites register all QUnit tests in the `unit/unitTests.qunit.ts` and all OPA5 tests in the `integration/opaTests.qunit.ts`.

To make TypeScript aware about the additional module paths for the `unit` and the `integration` test code, the `paths` information in `tsconfig.json` contains the following entries. They are already part of the app template, so you don't need to add them:

```json
{
	[...]
		"paths": {
			"com/myorg/myapp/*": ["./webapp/*"],
			"unit/*": ["./webapp/test/unit/*"],
			"integration/*": ["./webapp/test/integration/*"]
		}
	[...]
}
```

Note that these `paths` are only known to TypeScript (e.g. for code completion and type checks in the editor) - the UI5 module loader in the browser does not know about the `unit` and `integration` prefixes. Therefore, the test modules reference each other with *relative* imports (like `import "./controller/Main.qunit";` in `unit/unitTests.qunit.ts`), while the application code is imported with its full namespace (like `import Main from "com/myorg/myapp/controller/Main.controller";`).

> :tada: **NEW**: The overall TypeScript testing structure/setup is similar to the JavaScript structure except of using TypeScript to write the testsuites, the tests, the page objects, and the journeys.

## Exercise 6.1 - Fixing the QUnit test

After completing these steps you are able to write a QUnit test for your application in TypeScript.

1. In `webapp/test/unit/controller/Main.qunit.ts` modify the `QUnit.test` code to check the availability of the `locationChange` function. Replace the existing `QUnit.test(...)` with:

```ts
QUnit.test("The Main controller class has all custom methods", function (assert) {
	assert.expect(1);
	assert.strictEqual(typeof Main.prototype.locationChange, "function");
});
```

2. You can also add more asserts, e.g. you want to add an assert for the availability of the `loadWeatherData` function. As `assert.expect(...)` declares the number of expected assertions, increase it accordingly - otherwise the test fails with *"Expected 1 assertions, but 2 were run"*:

```ts
QUnit.test("The Main controller class has all custom methods", function (assert) {
	assert.expect(2);
	assert.strictEqual(typeof Main.prototype.locationChange, "function");
	assert.strictEqual(typeof Main.prototype.loadWeatherData, "function");
});
```

Now you can validate whether the test execution works properly by opening the general test page [http://localhost:8080/test/testsuite.qunit.html](http://localhost:8080/test/testsuite.qunit.html) in your browser while the development server is running (if it is not running, start it together with the test page: `npm start -- -o test/testsuite.qunit.html`). By clicking on the field `unit/unitTests` you will reach the generic test page for unit tests. 

> :tada: **NEW**: This exercise shows how you can benefit from code completion for your QUnit test code.

## Exercise 6.2 - Fixing the OPA5 journey

After completing these steps you are able to write an OPA5 test for your application in TypeScript.

1. In `webapp/test/integration/pages/MainPage.ts` modify the `MainPage` class by removing all actions and add the following action which enters the location *Heidelberg* in the input field with the id *location*:

```ts
  [...]
	// Actions
	iEnterLocationHeidelberg() {
		this.waitFor({
			id: "location",
			viewName,
			actions: new EnterText({
				text: "Heidelberg"
			}),
			errorMessage: "Did not find the 'location' input on the Main view"
		});
	}
  [...]
```

2. In `webapp/test/integration/pages/MainPage.ts` modify the `MainPage` class by removing all assertions and add the following assertion which checks the text of the first text control to contain the string *Heidelberg*:

```ts
  [...]
	// Assertions
	iShouldSeeTheLocationHeidelberg() {
		this.waitFor({
			controlType: "sap.m.Text",
			viewName,
			check: function(text: UI5Element[]): boolean {
				return (<Text> text[0]).getText(false).includes("Heidelberg");
			},
			success: function () {
				Opa5.assert.ok(true, "The location Heidelberg is displayed");
			},
			errorMessage: "Did not find the text control"
		});
	}
  [...]
```

3. Update the imports at the top of the file: the `Press` action is no longer used, but the `EnterText` action, the `Text` control and the `Element` base class (imported as `UI5Element`) are now needed. So replace the `import Press ...` line with the following imports:

```ts
import Text from "sap/m/Text";
import UI5Element from "sap/ui/core/Element";
import EnterText from "sap/ui/test/actions/EnterText";
```

The `Text` import is particularly important, because otherwise TypeScript considers the `Text` in the type cast as the DOM `Text` type. Similarly, `UI5Element` avoids confusion with the DOM `Element` type.

As result, the overall `MainPage.ts` file should look [like this](com.myorg.myapp/webapp/test/integration/pages/MainPage.ts).

4. In `webapp/test/integration/HelloJourney.ts` replace all existing `opaTest` entries with the following one:

```ts
opaTest("Should show location Heidelberg", function () {
	// Arrangements
	onTheMainPage.iStartMyUIComponent({
		componentConfig: {
			name: "com.myorg.myapp"
		}
	});

	// Actions
	onTheMainPage.iEnterLocationHeidelberg();

	// Assertions
	onTheMainPage.iShouldSeeTheLocationHeidelberg();

	// Cleanup
	onTheMainPage.iTeardownMyApp();
});
```

With the journey above, the application is started and the location *Heidelberg* is entered to the location input and then verifies whether the location `Heidelberg` has been loaded properly.

> :information_source: For simplicity, this integration test uses the real Nominatim and Open-Meteo services, so it needs an internet connection and fails when one of the services is not available. In real projects, you would rather replace such backend calls with mock data in tests (e.g. by stubbing them with [Sinon.JS](https://sinonjs.org/), which is available in UI5 tests), to make the tests fast and reliable.

Now you can validate whether the test execution works properly by opening the general test page [http://localhost:8080/test/testsuite.qunit.html](http://localhost:8080/test/testsuite.qunit.html) in your browser while the development server is running (if it is not running, start it together with the test page: `npm start -- -o test/testsuite.qunit.html`). By clicking on the field `integration/opaTests` you will reach the generic test page for integration tests. 

> :tada: **NEW**: This exercise shows how you can define your page object with TypeScript and benefit from code completion for your OPA5 journey using the OPA5 test code and your page object.

## Exercise 6.3 - Executing the tests

The tests can be executed either manually in the browser or in an automated way using the [UI5 Test Runner](https://www.npmjs.com/package/ui5-test-runner), which was already briefly introduced in [Exercise 1.4](../ex1/README.md#exercise-14---optional-running-the-tests). The setup provides the following options:

1. *Manual execution* using `npm start` and opening the [testsuite](http://localhost:8080/test/testsuite.qunit.html) in your browser (or, as done in exercise 6.1 or 6.2, directly opening the QUnit or the OPA5 test page). This is also suited for *test-driven* development: thanks to the live reload of the development server, an open test page re-runs the tests each time you save a source file.
2. *Headless testing against the running development server* using `npm run test-runner` while `npm start` is running. This quickly runs all tests in a headless browser, but does not measure the code coverage. With `npm run test-runner -- --watch`, the tests are re-run whenever you save a source file, so this is also suited for test-driven development without having a browser window open. (If the watch mode hangs after you saved a file during a running test, restart it - see [Exercise 1.4](../ex1/README.md#exercise-14---optional-running-the-tests).)
3. *Headless testing with code coverage* using `npm test`, which runs the linting and then the `test-ui5` script. It starts a separate development server with code instrumentation on port 8081, runs all tests, checks the code coverage and stops the server again. As it does not need anything else to be running, this is the option to use in continuous integration (CI) pipelines.

> :information_source: The steps of the third option can also be run separately: start the instrumented server with `npm run start-coverage` and, while it is running, execute the tests with `npm run test-runner-coverage`.

The code coverage is measured in the following way:
- `ui5-coverage.yaml` configures the `ui5-tooling-transpile-middleware` with `coverage: true`. With this setting, the TypeScript code is not only transpiled, but also *instrumented* (using [`babel-plugin-istanbul`](https://www.npmjs.com/package/babel-plugin-istanbul)), so the executed code is tracked while the tests are running.
- `.nycrc.json` excludes the test code itself from the coverage report.
- The UI5 Test Runner collects the coverage information from all test pages, creates the reports and checks the thresholds given in the `test-ui5` script in `package.json` (`-ccb 50 -ccf 50 -ccl 50 -ccs 50`: at least 50% of the branches, functions, lines and statements must be covered).

After running `npm test`, the console shows a coverage summary per file. To investigate the coverage of your TypeScript code in detail, open `coverage/lcov-report/index.html` in your browser: as the instrumentation happens on the TypeScript sources, the report shows the original TypeScript code. The test results, including screenshots taken during the OPA5 tests, can be found in `report/report.html`.

> :tada: **NEW**: In the 12/2026 update of this tutorial, the [Karma](https://karma-runner.github.io/) test runner has been replaced with the UI5 Test Runner, which runs the test pages in parallel in separate browser instances. Code coverage for TypeScript code is now measured by the `ui5-tooling-transpile` middleware itself, so no separate preprocessor is needed anymore.

## Exercise 6.4 - Creating a QUnit test for the WindDirection control (Optional)

After completing these steps you are able to write a QUnit test for your control in TypeScript.

1. Create a new file called `webapp/test/unit/control/WindDirection.qunit.ts`

2. First, import the `WindDirection` control

```ts
import WindDirection from "com/myorg/myapp/control/WindDirection";
```

3. Below, create a `QUnit.module` for the basic checks and a `QUnit.test` to validate the control properties:

```ts
QUnit.module("Basic Checks");

// some basic properties checks
QUnit.test("Properties", function (assert) {
	assert.expect(1);
	const oWindDirection = new WindDirection({
		direction: 25
	});
	assert.equal(oWindDirection.getDirection(), 25, "Check direction equals 25");
});
```

This QUnit test above creates a new instance of the `WindDirection` control and validates whether the direction is set properly.

4. Right after the import of the `WindDirection` control, before the `QUnit.module`, add the following code which creates a `UIArea` into which an instance of the `WindDirection` control can be rendered into:

```ts
// prepare DOM (create a location to place the custom control into)
const elem = document.createElement("div");
elem.id = "uiArea1";
document.body.appendChild(elem);
```

5. At the end of the file, add another `QUnit.test` to validate whether the `WindDirection` control is rendered correctly:

```ts
// some basic rendering checks
QUnit.test("Rendering", function (assert) {
	const done = assert.async();
	assert.expect(1);
	const oWindDirection = new WindDirection({
		direction: 25
	});
	oWindDirection.addEventDelegate({
		onAfterRendering: () => {
			const transform = (oWindDirection.getDomRef() as HTMLElement).style.transform;
			assert.strictEqual(transform, `rotate(${oWindDirection.getDirection() + 90}deg)`, 'Transform is in sync with property');
			done();
		}
	});
	oWindDirection.placeAt("uiArea1");
});
```

The test code above waits until the control has been rendered by using an event delegate. Once the control has been rendered, the test code verifies whether the `transform` style has been generated properly.

As result, the file should look [like this](com.myorg.myapp/webapp/test/unit/control/WindDirection.qunit.ts).

6. Add the new QUnit test `unit/control/WindDirection.qunit` to the QUnit testsuite `webapp/test/unit/unitTests.qunit.ts`, so that it looks like this:

```ts
import "./controller/Main.qunit";
import "./control/WindDirection.qunit";
```

> :warning: **Remark:** Use relative paths here. As explained above, the `unit/...` paths are only known to TypeScript - if you used them here, the tests could not be loaded in the browser and the unit tests would silently not be executed.

Now you can validate whether the test execution works properly by opening the general test page [http://localhost:8080/test/testsuite.qunit.html](http://localhost:8080/test/testsuite.qunit.html) in your browser while the development server is running (if it is not running, start it together with the test page: `npm start -- -o test/testsuite.qunit.html`). By clicking on the field `unit/unitTests` you will reach the generic test page for unit tests, which should now show three tests. 

> :tada: **NEW**: New QUnit or OPA tests need to be imported in the respective testsuite (`unit/unitTests.qunit.ts` or `integration/opaTests.qunit.ts`) to include them into the execution.

> :tada: **NEW**: You also learned how to create a QUnit test for controls checking their properties or the rendered control.

## Summary

Congratulations, you have also finished the last exercise of this tutorial. In this exercise, you learned how to write and extend tests in TypeScript, in particular:

- Overall testing setup/structure
- Writing QUnit tests in TypeScript for your application
- Creating QUnit tests in TypeScript for your controls
- Building OPA5 page objects and journeys for integration testing
- Different ways of executing the tests

Overall, you have now learned many noteworthy things about how TypeScript changes the way you write UI5 applications and how it improves your development efficiency. Furthermore, you have seen more than a dozen of the most significant changes and improvements that happened the UI5 TypeScript world since the summer 2022 edition of this tutorial.

For sure there is more to learn about TypeScript and more that happened in the past year in UI5 to improve TypeScript support, e.g. :tada::
- [writing controller extensions has been enabled](https://sap.github.io/ui5-typescript/releasenotes.html#overrides) in March 2023
- the [babel-plugin-transform-modules-ui5](https://github.com/ui5-community/babel-plugin-transform-modules-ui5) has been handed over by its creator Ryan Murphy to the UI5 community in March 2023
- for hundreds of UI5 APIs the type description and structure details have been improved over the past year  

But you should now have a solid foundation of knowledge to continue the journey on your own.

The result can also be downloaded as described in the exercises section of the tutorial's [README](../../README.md#exercises---get-started).
