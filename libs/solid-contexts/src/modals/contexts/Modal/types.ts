import type { Accessor } from 'solid-js';

import type { BaseContext } from '../../../context';

export type ModalContextOptions = {
	/**
	 * Keeps the dialog open on Escape when set. Defaults to `false`; explicit
	 * `close()` still works. Suppresses the current native `cancel` request by
	 * calling `preventDefault()` on it; native `cancel` semantics still apply to
	 * later requests. This behaviour is deliberately unchanged.
	 */
	sticky?: boolean;
	/**
	 * Whether Escape closes the dialog. Defaults to `true`, preserving native
	 * `<dialog>` cancellation; set to `false` to block the Escape key entirely.
	 *
	 * The opt-out is enforced at the keyboard boundary: the headless controller
	 * calls `preventDefault()` and `stopImmediatePropagation()` on the Escape
	 * `keydown`, so the browser never generates a native `cancel` for that key.
	 * Repeated Escape presses therefore cannot dismiss the dialog and produce no
	 * `onCancel` callback. This is distinct from `sticky`, which only suppresses
	 * one native close request; the two flags are independent. Explicit `close()`
	 * still works.
	 */
	escapeDismisses?: boolean;
	/**
	 * Whether clicking the backdrop area closes the dialog. Defaults to `true`;
	 * set to `false` to ignore backdrop clicks. Clicks on dialog content are ignored.
	 */
	clickOutsideDismisses?: boolean;
	onClose?: () => void;
	/**
	 * Fires only for an unsuppressed native `cancel` event. A `sticky` request is
	 * suppressed (no callback), and `escapeDismisses={false}` blocks the Escape
	 * key before `cancel` is generated (no callback for that key). Callbacks
	 * therefore report real dismissals, consistent with `onClose` and
	 * `onOpenChange`.
	 */
	onCancel?: () => void;
	onOpenChange?: (open: boolean) => void;
};

export type ModalContext = BaseContext & {
	type: 'modal';
	id: string;
	setTargetRef: (el: HTMLDialogElement | null) => void;
	sticky: Accessor<boolean>;
	open: () => void;
	close: () => Promise<void>;
};

export type ModalContextValue = [ModalContext];
