/**
 * dependency-cruiser configuration for the No Comply monorepo.
 *
 * Rule A targets one specific, load-order-sensitive pattern:
 *
 *   a `constants.ts` module that imports a value at runtime from ANOTHER
 *   domain's barrel (`src/<domain>/index.ts`) and dereferences it while the
 *   module body is evaluated (e.g. `...omitPropKeys(SIZED_CONTENT_MIXIN_PROPS)`).
 *
 * Why it matters: under Vite-node SSR interop the barrel binding can still be
 * `undefined` when `constants.ts` runs (there is an action <-> content barrel
 * cycle), producing "Cannot read properties of undefined (reading 'filter')"
 * at suite load time. Importing the mixin module directly avoids the barrel.
 *
 * LIMITATION: dependency-cruiser sees imports, not evaluation order. It cannot
 * tell whether an imported binding is dereferenced at module-evaluation time or
 * lazily inside a function body. Rule A therefore flags ALL runtime imports
 * from another domain's barrel inside `constants.ts` (constants modules are, by
 * convention, evaluated eagerly, and are the exact place the fatal
 * dereferences happen). It deliberately does NOT ban barrel imports in
 * general: function-body barrel imports in `.tsx` components and all
 * type-only imports are allowed.
 *
 * Rule B keeps the remaining circular dependencies visible as warnings without
 * blocking the build. Type-only edges are excluded from both rules where
 * dependency-cruiser supports it.
 */
module.exports = {
	forbidden: [
		{
			name: 'no-cross-domain-barrel-runtime-import-in-constants',
			comment:
				'constants.ts must not import runtime values from another domain barrel (index.ts) of standard-ui: ' +
				'the barrel binding may still be undefined at module-evaluation time under Vite-node SSR interop ' +
				'(action <-> content cycle). Import the mixin module directly instead, e.g. ' +
				"from '../../../content/mixins/SizedContent'. See .dependency-cruiser.cjs for the limitation.",
			severity: 'error',
			from: {
				path: '^src/([^/]+)/.*constants\\.ts$',
			},
			to: {
				path: '^src/(?!$1/)[^/]+/index\\.ts$',
				dependencyTypesNot: ['type-only'],
			},
		},
		{
			name: 'no-circular',
			comment:
				'A circular dependency. Most of the existing cycles are benign (type-only edges or references used ' +
				'inside function bodies), so this rule warns instead of failing the build. Do not silence it by ' +
				'ignoring modules: fix the cycle or leave it visible.',
			severity: 'warn',
			from: {},
			to: {
				circular: true,
				dependencyTypesNot: ['type-only'],
			},
		},
	],
	options: {
		// Keep the check scoped to the package being cruised: don't follow into
		// dependencies, and don't follow workspace siblings either (they are
		// resolved to ../<sibling>/src via the workspace symlinks, and their own
		// cycles are not this package's concern).
		doNotFollow: {
			path: '(^|/)node_modules/|^\\.\\./',
		},
		tsPreCompilationDeps: true,
		tsConfig: {
			fileName: 'tsconfig.json',
		},
	},
};
