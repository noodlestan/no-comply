import type { Accessor } from 'solid-js';

import type { BaseContext } from '../../../context';

export type ModalContextOptions = {
	sticky?: boolean;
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
