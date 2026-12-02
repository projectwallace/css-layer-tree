import { test, expect } from 'vitest'
import { layer_tree } from '../src/index.ts'

test('@import url() layer', () => {
	const actual = layer_tree('@import url("foo.css") layer;')
	const expected = [
		{
			name: '__anonymous-1__',
			is_anonymous: true,
			locations: [{ line: 1, column: 1, start: 0, end: 29 }],
			children: [],
		},
	]
	expect(actual).toEqual(expected)
})

test('@IMPORT url() layer', () => {
	const actual = layer_tree('@IMPORT url("foo.css") layer;')
	const expected = [
		{
			name: '__anonymous-1__',
			is_anonymous: true,
			locations: [{ line: 1, column: 1, start: 0, end: 29 }],
			children: [],
		},
	]
	expect(actual).toEqual(expected)
})

test('@import url() LAYER', () => {
	const actual = layer_tree('@import url("foo.css") LAYER;')
	const expected = [
		{
			name: '__anonymous-1__',
			is_anonymous: true,
			locations: [{ line: 1, column: 1, start: 0, end: 29 }],
			children: [],
		},
	]
	expect(actual).toEqual(expected)
})

test('@import url() layer(named)', () => {
	const actual = layer_tree('@import url("foo.css") layer(named);')
	const expected = [
		{
			name: 'named',
			is_anonymous: false,
			locations: [{ line: 1, column: 1, start: 0, end: 36 }],
			children: [],
		},
	]
	expect(actual).toEqual(expected)
})

test('@import url() LAYER(named)', () => {
	const actual = layer_tree('@import url("foo.css") LAYER(named);')
	const expected = [
		{
			name: 'named',
			is_anonymous: false,
			locations: [{ line: 1, column: 1, start: 0, end: 36 }],
			children: [],
		},
	]
	expect(actual).toEqual(expected)
})

test('@import url() layer(named.nested)', () => {
	const actual = layer_tree('@import url("foo.css") layer(named.nested);')
	const expected = [
		{
			name: 'named',
			is_anonymous: false,
			locations: [{ line: 1, column: 1, start: 0, end: 43 }],
			children: [
				{
					name: 'nested',
					is_anonymous: false,
					locations: [{ line: 1, column: 1, start: 0, end: 43 }],
					children: [],
				},
			],
		},
	]
	expect(actual).toEqual(expected)
})

test('@import url() layer(named.nested     )', () => {
	const actual = layer_tree('@import url("foo.css") layer(named.nested     );')
	const expected = [
		{
			name: 'named',
			is_anonymous: false,
			locations: [{ line: 1, column: 1, start: 0, end: 48 }],
			children: [
				{
					name: 'nested',
					is_anonymous: false,
					locations: [{ line: 1, column: 1, start: 0, end: 48 }],
					children: [],
				},
			],
		},
	]
	expect(actual).toEqual(expected)
})

test('@import url() layer(/* test */named.nested     )', () => {
	const actual = layer_tree('@import url("foo.css") layer(/* test */named.nested     );')
	const expected = [
		{
			name: 'named',
			is_anonymous: false,
			locations: [{ line: 1, column: 1, start: 0, end: 58 }],
			children: [
				{
					name: 'nested',
					is_anonymous: false,
					locations: [{ line: 1, column: 1, start: 0, end: 58 }],
					children: [],
				},
			],
		},
	]
	expect(actual).toEqual(expected)
})

// Invalid CSS: the parser reads these as two names (`a` and `b`), only the first is used
test('@import url() layer(a . b) uses only the first layer name', () => {
	const actual = layer_tree('@import url(x) layer(a . b);')
	const expected = [
		{
			name: 'a',
			is_anonymous: false,
			locations: [{ line: 1, column: 1, start: 0, end: 28 }],
			children: [],
		},
	]
	expect(actual).toEqual(expected)
})

test('@import url() layer(a..b) uses only the first layer name', () => {
	const actual = layer_tree('@import url(x) layer(a..b);')
	const expected = [
		{
			name: 'a',
			is_anonymous: false,
			locations: [{ line: 1, column: 1, start: 0, end: 27 }],
			children: [],
		},
	]
	expect(actual).toEqual(expected)
})

test('@import url() layer(a.) skips trailing empty segment', () => {
	const actual = layer_tree('@import url(x) layer(a.);')
	const expected = [
		{
			name: 'a',
			is_anonymous: false,
			locations: [{ line: 1, column: 1, start: 0, end: 25 }],
			children: [],
		},
	]
	expect(actual).toEqual(expected)
})

test('@import url() layer(a\\.b) escaped dot is part of the layer name', () => {
	const actual = layer_tree('@import url(x) layer(a\\.b);')
	const expected = [
		{
			name: 'a\\.b',
			is_anonymous: false,
			locations: [{ line: 1, column: 1, start: 0, end: 27 }],
			children: [],
		},
	]
	expect(actual).toEqual(expected)
})
