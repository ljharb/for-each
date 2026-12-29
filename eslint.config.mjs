import ljharb from '@ljharb/eslint-config/flat';

export default [
	...ljharb,
	{
		rules: {
			eqeqeq: ['error', 'allow-null'],
			'func-name-matching': 'off',
			'func-style': 'off',
			'max-nested-callbacks': ['error', 3],
			'max-params': ['error', 3],
			'max-statements': ['error', 14],
			'no-extra-parens': 'off',
			'no-invalid-this': 'warn',
			'no-restricted-syntax': [
				'error',
				'BreakStatement',
				'ContinueStatement',
				'DebuggerStatement',
				'LabeledStatement',
				'WithStatement',
			],
		},
	},
	{
		files: ['test/**'],
		rules: {
			'array-bracket-newline': 'off',
			'array-element-newline': 'off',
			'max-statements-per-line': 'off',
			'no-magic-numbers': 'off',
		},
	},
];
