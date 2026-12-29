# for-each <sup>[![Version Badge][npm-version-svg]][package-url]</sup>

[![github actions][actions-image]][actions-url]
[![coverage][codecov-image]][codecov-url]
[![License][license-image]][license-url]
[![Downloads][downloads-image]][downloads-url]

[![npm badge][npm-badge-png]][package-url]

A better forEach.

## Example

Like `Array.prototype.forEach` but works on objects.

```js
var forEach = require("for-each")

forEach({ key: "value" }, function (value, key, object) {
    /* code */
})
```

As a bonus, it's also a perfectly function shim/polyfill for arrays too!

```js
var forEach = require("for-each")

forEach([1, 2, 3], function (value, index, array) {
    /* code */
})
```

## Installation

`npm install for-each`

## MIT Licenced

[package-url]: https://npmjs.com/package/for-each
[npm-version-svg]: https://versionbadg.es/ljharb/for-each.svg
[npm-badge-png]: https://nodei.co/npm/for-each.png?downloads=true&stars=true
[license-image]: https://img.shields.io/npm/l/for-each.svg
[license-url]: LICENSE
[downloads-image]: https://img.shields.io/npm/dm/for-each.svg
[downloads-url]: https://npm-stat.com/charts.html?package=for-each
[codecov-image]: https://codecov.io/gh/ljharb/for-each/branch/main/graphs/badge.svg
[codecov-url]: https://app.codecov.io/gh/ljharb/for-each/
[actions-image]: https://img.shields.io/github/check-runs/ljharb/for-each/main
[actions-url]: https://github.com/ljharb/for-each/actions
