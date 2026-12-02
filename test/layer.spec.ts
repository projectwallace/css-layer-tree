import { test, expect } from 'vitest'
import { layer_tree } from '../src/index.ts'

test('single anonymous layer without body', () => {
	const actual = layer_tree('@layer;')
	const expected = [
		{
			name: '__anonymous-1__',
			is_anonymous: true,
			children: [],
			locations: [{ line: 1, column: 1, start: 0, end: 7 }],
		},
	]
	expect(actual).toEqual(expected)
})

test('single anonymous layer with body', () => {
	const actual = layer_tree('@layer {}')
	const expected = [
		{
			name: '__anonymous-1__',
			is_anonymous: true,
			children: [],
			locations: [{ line: 1, column: 1, start: 0, end: 9 }],
		},
	]
	expect(actual).toEqual(expected)
})

test('single named layer without body', () => {
	const actual = layer_tree('@layer first;')
	const expected = [
		{
			name: 'first',
			is_anonymous: false,
			children: [],
			locations: [{ line: 1, column: 1, start: 0, end: 13 }],
		},
	]
	expect(actual).toEqual(expected)
})

test('single named layer with body', () => {
	const actual = layer_tree('@layer first {}')
	const expected = [
		{
			name: 'first',
			is_anonymous: false,
			children: [],
			locations: [{ line: 1, column: 1, start: 0, end: 15 }],
		},
	]
	expect(actual).toEqual(expected)
})

test('multiple named layers in one line', () => {
	const actual = layer_tree(`@layer first, second;`)
	const expected = [
		{
			name: 'first',
			is_anonymous: false,
			children: [],
			locations: [{ line: 1, column: 1, start: 0, end: 21 }],
		},
		{
			name: 'second',
			is_anonymous: false,
			children: [],
			locations: [{ line: 1, column: 1, start: 0, end: 21 }],
		},
	]
	expect(actual).toEqual(expected)
})

test('repeated use of the same layer name', () => {
	const actual = layer_tree(`
		@layer first {}
		@layer first {}
	`)
	const expected = [
		{
			name: 'first',
			is_anonymous: false,
			children: [],
			locations: [
				{ line: 2, column: 3, start: 3, end: 18 },
				{ line: 3, column: 3, start: 21, end: 36 },
			],
		},
	]
	expect(actual).toEqual(expected)
})

test('nested layers', () => {
	const actual = layer_tree(`
		@layer first {
			@layer second {
				@layer third {}
				@media all {}
				@layer fourth {}
			}
		}
	`)
	const expected = [
		{
			name: 'first',
			is_anonymous: false,
			locations: [{ line: 2, column: 3, start: 3, end: 104 }],
			children: [
				{
					name: 'second',
					is_anonymous: false,
					locations: [{ line: 3, column: 4, start: 21, end: 100 }],
					children: [
						{
							name: 'third',
							is_anonymous: false,
							locations: [{ line: 4, column: 5, start: 41, end: 56 }],
							children: [],
						},
						{
							name: 'fourth',
							is_anonymous: false,
							locations: [{ line: 6, column: 5, start: 79, end: 95 }],
							children: [],
						},
					],
				},
			],
		},
	]
	expect(actual).toEqual(expected)
})

test('nested layers with anonymous layers', () => {
	const actual = layer_tree(`
		@layer {
			@layer {}
		}
	`)
	const expected = [
		{
			name: '__anonymous-1__',
			is_anonymous: true,
			locations: [{ line: 2, column: 3, start: 3, end: 28 }],
			children: [
				{
					name: '__anonymous-2__',
					is_anonymous: true,
					children: [],
					locations: [{ line: 3, column: 4, start: 15, end: 24 }],
				},
			],
		},
	]
	expect(actual).toEqual(expected)
})

test('consecutive anonymous layers', () => {
	const actual = layer_tree(`
		@layer {}
		@layer {}
	`)
	const expected = [
		{
			name: '__anonymous-1__',
			is_anonymous: true,
			locations: [{ line: 2, column: 3, start: 3, end: 12 }],
			children: [],
		},
		{
			name: '__anonymous-2__',
			is_anonymous: true,
			locations: [{ line: 3, column: 3, start: 15, end: 24 }],
			children: [],
		},
	]
	expect(actual).toEqual(expected)
})

test('nested layers with anonymous layers and duplicate names', () => {
	const actual = layer_tree(`
		@layer {
			@layer first {}
		}

		@layer first {}
	`)
	const expected = [
		{
			name: '__anonymous-1__',
			is_anonymous: true,
			locations: [{ line: 2, column: 3, start: 3, end: 34 }],
			children: [
				{
					name: 'first',
					is_anonymous: false,
					children: [],
					locations: [{ line: 3, column: 4, start: 15, end: 30 }],
				},
			],
		},
		{
			name: 'first',
			is_anonymous: false,
			locations: [{ line: 6, column: 3, start: 38, end: 53 }],
			children: [],
		},
	]
	expect(actual).toEqual(expected)
})

test('uppercase @LAYER without body', () => {
	const actual = layer_tree('@LAYER first;')
	const expected = [
		{
			name: 'first',
			is_anonymous: false,
			children: [],
			locations: [{ line: 1, column: 1, start: 0, end: 13 }],
		},
	]
	expect(actual).toEqual(expected)
})

test('uppercase @LAYER with body', () => {
	const actual = layer_tree('@LAYER first { @LaYeR second {} }')
	const expected = [
		{
			name: 'first',
			is_anonymous: false,
			locations: [{ line: 1, column: 1, start: 0, end: 33 }],
			children: [
				{
					name: 'second',
					is_anonymous: false,
					children: [],
					locations: [{ line: 1, column: 16, start: 15, end: 31 }],
				},
			],
		},
	]
	expect(actual).toEqual(expected)
})

test('uppercase anonymous @LAYER', () => {
	const actual = layer_tree('@LAYER {}')
	const expected = [
		{
			name: '__anonymous-1__',
			is_anonymous: true,
			children: [],
			locations: [{ line: 1, column: 1, start: 0, end: 9 }],
		},
	]
	expect(actual).toEqual(expected)
})

test('comments are not part of layer names in a statement', () => {
	const actual = layer_tree('@layer /* a */ first, /* b */ second;')
	const expected = [
		{
			name: 'first',
			is_anonymous: false,
			children: [],
			locations: [{ line: 1, column: 1, start: 0, end: 37 }],
		},
		{
			name: 'second',
			is_anonymous: false,
			children: [],
			locations: [{ line: 1, column: 1, start: 0, end: 37 }],
		},
	]
	expect(actual).toEqual(expected)
})

test('comments are not part of layer names in a block', () => {
	const actual = layer_tree('@layer /* a */ first {}')
	const expected = [
		{
			name: 'first',
			is_anonymous: false,
			children: [],
			locations: [{ line: 1, column: 1, start: 0, end: 23 }],
		},
	]
	expect(actual).toEqual(expected)
})

test('layer statement nested in a layer block declares sublayers', () => {
	const actual = layer_tree('@layer a { @layer b, c; }')
	const expected = [
		{
			name: 'a',
			is_anonymous: false,
			locations: [{ line: 1, column: 1, start: 0, end: 25 }],
			children: [
				{
					name: 'b',
					is_anonymous: false,
					children: [],
					locations: [{ line: 1, column: 12, start: 11, end: 23 }],
				},
				{
					name: 'c',
					is_anonymous: false,
					children: [],
					locations: [{ line: 1, column: 12, start: 11, end: 23 }],
				},
			],
		},
	]
	expect(actual).toEqual(expected)
})

test('whitespace and empty segments in a layer name never end up in the tree', () => {
	// Invalid CSS: the parser splits these into separate, clean layer names
	const actual = layer_tree('@layer a . b, c..d;')
	const loc = { line: 1, column: 1, start: 0, end: 19 }
	const expected = ['a', 'b', 'c', 'd'].map((name) => ({
		name,
		is_anonymous: false,
		children: [],
		locations: [loc],
	}))
	expect(actual).toEqual(expected)
})

test('escaped dot is part of the layer name', () => {
	const actual = layer_tree('@layer a\\.b;')
	const expected = [
		{
			name: 'a\\.b',
			is_anonymous: false,
			children: [],
			locations: [{ line: 1, column: 1, start: 0, end: 12 }],
		},
	]
	expect(actual).toEqual(expected)
})
