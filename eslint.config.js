'use strict';

const { defineConfig } = require( 'eslint/config' );
const wikimedia = require( 'eslint-config-wikimedia/flat' );

module.exports = defineConfig( [
	{
		files: [ 'eslint.config.js', 'scripts/**/*.js', 'tests/**/*.js' ],
		extends: [ wikimedia( 'server' ) ],
		languageOptions: { sourceType: 'commonjs' },
		settings: { node: { version: '>=24' } },
		rules: { camelcase: [ 'error', { allow: [ 'issue_number' ] } ] }
	},
	{
		files: [ 'tests/**/*.js' ],
		extends: [ wikimedia( 'jest' ) ],
		languageOptions: { globals: { document: 'readonly', window: 'readonly' } },
		settings: { jsdoc: { tagNamePreference: { 'jest-environment': 'jest-environment' } } },
		// Tests read fixture paths from the checked-in manifest.
		rules: { 'security/detect-non-literal-fs-filename': 'off' }
	},
	{
		files: [ 'src/**/*.js' ],
		extends: [ wikimedia( 'client', 'jquery', 'mediawiki' ) ],
		languageOptions: {
			sourceType: 'script',
			globals: { require: 'off', module: 'off', exports: 'off' }
		},
		rules: {
			// Re-enable these rules as the imported scripts are cleaned up.
			'array-bracket-spacing': 'off',
			'comma-dangle': 'off',
			'computed-property-spacing': [ 'error', 'never' ],
			curly: 'off',
			'eol-last': 'off',
			indent: 'off',
			'max-len': 'off',
			'no-console': [ 'error', { allow: [ 'error', 'warn', 'log' ] } ],
			'no-jquery/no-global-selector': 'off',
			'no-multi-spaces': 'off',
			'no-multiple-empty-lines': [ 'error', { max: 2 } ],
			'no-tabs': 'off',
			'no-trailing-spaces': 'off',
			'no-var': 'off',
			'prefer-arrow-callback': 'off',
			'quote-props': 'off',
			quotes: 'off',
			'space-before-function-paren': 'off',
			'space-in-parens': [ 'error', 'never' ],
			'unicorn/prefer-includes': 'off'
		}
	},
	{
		files: [ 'src/afc-add-project-tags.js' ],
		rules: {
			'no-cond-assign': 'off',
			'no-implicit-globals': 'off',
			'no-shadow': [ 'error', { allow: [ 'data' ] } ],
			semi: 'off'
		}
	},
	{
		files: [ 'src/afc-submit-wizard.js' ],
		rules: {
			'array-callback-return': [ 'error', { allowImplicit: true } ],
			'jsdoc/check-tag-names': 'off',
			'jsdoc/no-multi-asterisks': 'off',
			'jsdoc/no-undefined-types': 'off',
			'jsdoc/require-returns': 'off',
			'jsdoc/tag-lines': 'off',
			'no-cond-assign': 'off',
			'no-jquery/no-each-util': 'off',
			'no-jquery/no-extend': 'off',
			'no-redeclare': [ 'error', { builtinGlobals: false } ],
			// Closing nowiki tags and signatures are split to avoid wiki preprocessing.
			'no-useless-concat': 'off',
			'wrap-iife': [ 'error', 'inside' ]
		}
	},
	{
		files: [ 'src/afchd-wizard.js' ],
		rules: {
			'no-return-assign': 'off',
			'operator-linebreak': 'off'
		}
	},
	{
		files: [ 'src/dyk-nomination-wizard.js' ],
		languageOptions: { globals: { Morebits: 'readonly' } },
		rules: {
			'array-callback-return': 'off',
			'arrow-parens': [ 'error', 'as-needed' ],
			'brace-style': 'off',
			camelcase: [ 'error', { allow: [ 'readable_text' ] } ],
			'keyword-spacing': 'off',
			'new-cap': [ 'error', { newIsCapExceptionPattern: '^Morebits\\.' } ],
			'no-alert': 'off',
			'no-octal-escape': 'off',
			'no-implicit-globals': 'off',
			'no-return-assign': 'off',
			'no-shadow': [ 'error', { allow: [ '$html', 'dykpage' ] } ],
			'no-use-before-define': 'off',
			'no-useless-concat': 'off',
			'space-in-parens': 'off',
			'space-infix-ops': 'off',
			'spaced-comment': 'off'
		}
	},
	{
		files: [ 'src/g13-restore-wizard.js' ],
		rules: {
			'no-implicit-globals': 'off',
			'no-jquery/no-event-shorthand': 'off'
		}
	}
] );
