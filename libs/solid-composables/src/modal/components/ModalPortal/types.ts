import type { ModalContextValue } from '@no-comply/solid-contexts';

export type ModalPortalProps = {
	context: ModalContextValue;
	/**
	 * When `false` (default), render the provider in place without `Portal`.
	 * `showModal()` supplies top-layer stacking; portalling is an opt-in escape
	 * hatch for ancestor CSS inheritance and outer-`<form>` isolation.
	 */
	portal?: boolean;
};
