import { createAriaDialog } from '@no-comply/solid-accessibility';
import { createExposable, createModalContext, exposeAPI } from '@no-comply/solid-contexts';
import { combineProps, computedProps } from '@no-comply/solid-primitives';

import { createFocusTrap } from '../../../focus';

import { $MODAL_DIALOG } from './constants';
import type { ModalDialogAPI, ModalDialogProps } from './types';

export const createModalDialog = (props: ModalDialogProps = {}): ModalDialogAPI => {
	const [locals, expose] = createExposable($MODAL_DIALOG, props);

	const contextValue = createModalContext(locals);
	const [context] = contextValue;

	const { $root: $dialogRoot, $label, $description } = createAriaDialog(locals);

	// Native showModal() owns focus entry and return. The custom focus trap is
	// opt-in; `focusable` only has meaning inside that trap, where it makes the
	// container join the tab cycle with tabIndex=0. Without it the container is
	// still a programmatic fallback target (tabIndex=-1) for the case where the
	// original trigger was unmounted while the dialog was open.
	const $focusTrapRoot = locals.trapFocus ? createFocusTrap(locals).$root : {};

	const $fallbackFocusRoot = computedProps({
		tabIndex: () => (locals.trapFocus ? (locals.focusable ? 0 : -1) : undefined),
	});

	// `escapeDismisses={false}` is a keyboard-boundary opt-out: preventing the
	// key event and stopping immediate propagation keeps the browser from ever
	// generating a native `cancel`, so repeated Escape cannot dismiss the dialog.
	// `sticky` stays untouched in the native `cancel` path.
	const $escapeGuardRoot = computedProps({
		onKeyDown: () => {
			if (locals.escapeDismisses !== false) {
				return undefined;
			}
			return (ev: KeyboardEvent) => {
				if (ev.key === 'Escape') {
					ev.preventDefault();
					ev.stopImmediatePropagation();
				}
			};
		},
	});

	const $dialogContextRoot = {
		ref: context.setTargetRef,
	};

	const $static = {
		component: 'dialog' as const,
	};
	const $root = $static;

	return exposeAPI(expose, '$root', {
		$root: combineProps(
			$dialogRoot,
			$dialogContextRoot,
			$escapeGuardRoot,
			$focusTrapRoot,
			$fallbackFocusRoot,
			$root,
		),
		$label,
		$description,
		context,
		contextValue,
	});
};
