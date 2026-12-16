import type {
	AriaDialogAPI,
	AriaDialogProps,
	AriaLabelledAPI,
} from '@no-comply/solid-accessibility';
import type {
	ModalContext,
	ModalContextOptions,
	ModalContextValue,
} from '@no-comply/solid-contexts';

import type { FocusTrapProps } from '../../../focus';

export type ModalDialogProps = AriaDialogProps &
	FocusTrapProps &
	ModalContextOptions & {
		trapFocus?: boolean;
		onDiscard?: (context: ModalContext) => void;
	};

export type ModalDialogAPI = {
	$root: AriaDialogAPI['$root'] & {
		ref: (el: HTMLDialogElement | null) => void;
		component: 'dialog';
	};
	$label: AriaLabelledAPI['$label'];
	$description: AriaLabelledAPI['$description'];
	context: ModalContext;
	contextValue: ModalContextValue;
};
