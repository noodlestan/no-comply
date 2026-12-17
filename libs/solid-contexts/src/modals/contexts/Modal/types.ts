import type { Accessor } from 'solid-js';

import type { BaseContext } from '../../../context';

export type ModalContextOptions = {
	sticky?: boolean;
	/**
	 * Whether Escape closes the dialog. Defaults to `true`, preserving native
	 * `<dialog>` cancellation; set to `false` to ignore Escape.
	 */
	escapeDismisses?: boolean;
	/**
	 * Whether clicking the backdrop area closes the dialog. Defaults to `true`;
	 * set to `false` to ignore backdrop clicks. Clicks on dialog content are ignored.
	 */
	clickOutsideDismisses?: boolean;
	onClose?: () => void;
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
