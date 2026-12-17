import { uuid } from '@no-comply/solid-primitives';
import { createSignal, onCleanup, onMount } from 'solid-js';

import type { ModalContext, ModalContextOptions, ModalContextValue } from './types';

export const createModalContext = (options: ModalContextOptions = {}): ModalContextValue => {
	const [isOpen, setIsOpen] = createSignal(false);
	let targetEl: HTMLDialogElement | undefined;
	let resolveClose: (() => void) | undefined;

	const id = uuid();

	const sticky = () => Boolean(options.sticky);

	// `escapeDismisses={false}` is enforced at the keyboard boundary by the
	// headless dialog controller, which blocks Escape before a native `cancel`
	// is generated. Suppression here belongs to `sticky` alone and is unchanged:
	// it prevents only the current native close request.
	const escapeDismissalSuppressed = () => sticky();

	const setOpen = (open: boolean) => {
		if (isOpen() === open) {
			return;
		}
		setIsOpen(open);
		options.onOpenChange?.(open);
	};

	const handleClose = () => {
		setOpen(false);
		options.onClose?.();
		resolveClose?.();
		resolveClose = undefined;
	};

	const handleCancel = (ev: Event) => {
		if (escapeDismissalSuppressed()) {
			ev.preventDefault();
			return;
		}
		options.onCancel?.();
	};

	const close = async () => {
		if (!targetEl?.open) {
			return;
		}
		const closed = new Promise<void>(resolve => (resolveClose = resolve));
		targetEl.close();
		return closed;
	};

	// Native backdrop clicks target the <dialog> element, but so do clicks on its
	// own empty surface. Only coordinates beyond the dialog's bounding rectangle
	// identify a true backdrop click; a click anywhere inside (content or empty
	// surface) leaves the dialog open.
	const handleClick = (ev: MouseEvent) => {
		const el = targetEl;
		if (options.clickOutsideDismisses === false || !el || ev.target !== el) {
			return;
		}
		const rect = el.getBoundingClientRect();
		const insideRect =
			ev.clientX >= rect.left &&
			ev.clientX <= rect.right &&
			ev.clientY >= rect.top &&
			ev.clientY <= rect.bottom;
		if (!insideRect) {
			close();
		}
	};

	const open = () => {
		if (!targetEl || !targetEl.isConnected || targetEl.open) {
			return;
		}
		targetEl.showModal();
		setOpen(true);
	};

	const setTargetRef = (el: HTMLDialogElement | null) => {
		targetEl = el ?? undefined;
	};

	onMount(() => {
		// Solid assigns refs during element creation, before the dialog is connected.
		// showModal() throws "Dialog element is not connected" if called from the ref.
		const el = targetEl;
		if (!el) {
			return;
		}
		el.addEventListener('close', handleClose);
		el.addEventListener('cancel', handleCancel);
		el.addEventListener('click', handleClick);
		if (!el.open) {
			el.showModal();
		}
		setOpen(true);
	});

	onCleanup(() => {
		targetEl?.removeEventListener('close', handleClose);
		targetEl?.removeEventListener('cancel', handleCancel);
		targetEl?.removeEventListener('click', handleClick);
	});

	const context: ModalContext = {
		type: 'modal',
		id,
		setTargetRef,
		sticky,
		open,
		close,
	};

	return [context];
};
