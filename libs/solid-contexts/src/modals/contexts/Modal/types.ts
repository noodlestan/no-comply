import type { Accessor } from 'solid-js';

import type { BaseContext } from '../../../context';

export type ModalContextOptions = {
	/**
	 * Keeps the dialog open on Escape when set. Defaults to `false`; explicit
	 * `close()` still works. An independent opt-out with the same effect on
	 * Escape as `escapeDismisses={false}`: either flag alone suppresses Escape.
	 */
	sticky?: boolean;
	/**
	 * Whether Escape closes the dialog. Defaults to `true`, preserving native
	 * `<dialog>` cancellation; set to `false` to ignore Escape. Independent of
	 * `sticky`: either flag alone suppresses Escape, with no precedence between
	 * them. Explicit `close()` still works.
	 */
	escapeDismisses?: boolean;
	/**
	 * Whether clicking the backdrop area closes the dialog. Defaults to `true`;
	 * set to `false` to ignore backdrop clicks. Clicks on dialog content are ignored.
	 */
	clickOutsideDismisses?: boolean;
	onClose?: () => void;
	/**
	 * Fires only when Escape actually dismisses the dialog. A suppressed Escape
	 * (`sticky` or `escapeDismisses={false}`) does not call it, so callbacks
	 * report real dismissals, consistent with `onClose` and `onOpenChange`.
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
