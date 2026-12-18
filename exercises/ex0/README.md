# Exercise 0 - Get Prepared

To get started, you need to ensure that you have a recent [Node.js](https://nodejs.org/de/download) version (at least 22.22, recommended: an LTS version like 24.x or 26.x) installed on your machine.

## Install Yeoman And Easy UI5

Next to [Node.js](https://nodejs.org/de/download) you need to install [Yeoman](https://yeoman.io/) and the [Easy UI5 Generator](https://github.com/SAP/generator-easy-ui5). Both NPM packages will be installed globally by entering the following command in your console:

```sh
npm install -g yo generator-easy-ui5
```

> :information_source: Recent npm versions no longer run the install scripts of packages by default and print a warning like `npm warn install-scripts 1 package has install scripts not yet covered by allowScripts: yo@... (postinstall: yodoctor)`. You can ignore this warning: the skipped script only runs a diagnosis of the Yeoman setup, which is not needed for this tutorial.

Please verify your installation to see if Yeoman has been installed correctly and the Easy UI5 Generator is available by executing the following command in your console:

```sh
yo --generators
```

Make sure that `easy-ui5` is listed.

To verify the version of the installed generator-easy-ui5 you can run the following command:

```sh
npm list -g "generator-easy-ui5"
```

## Optional: Configure Git

The generator used in the next exercise initializes a local git repository for the new application and creates an initial commit. If you have never used git on your machine, configure your name and email address first, so this commit can be created (otherwise the generator just prints a hint and the repository is left without a commit). Git itself is not needed for this tutorial: if it is not installed, the generator skips the repository with a warning.

To configure your name and email address:

```sh
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

## Summary

Now that you have prepared your computer you can go ahead and create your first UI5 TypeScript application.

Continue to - [Exercise 1 - Create And Run Your Application](../ex1/README.md)
