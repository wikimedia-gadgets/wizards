/** @jest-environment jsdom */
'use strict';

const { mw } = require( 'mock-mediawiki' );

test( 'loads mock-mediawiki', () => {
	expect( mw.Api ).toBeDefined();
} );
