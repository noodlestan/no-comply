// @vitest-environment jsdom

import { createRoot } from 'solid-js';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { createModalContext } from './createModalContext';
import type { ModalContext, ModalContextOptions } from './types';

const flushEffects = () => Promise.resolve();

type DialogFixture = ReturnType<typeof createDialogFixture>;

const createDialogFixture = (initiallyOpen = false) => {
	const element = document.createElement('dialog');
	element.open = initiallyOpen;
	const showModal = vi.fn(() => {
		element.open = true;
	});
	const close = vi.fn(() => {
		element.open = false;
		element.dispatchEvent(new Event('close'));
	});
	Object.defineProperties(element, {
		showModal: { value: showModal, configurable: true },
		close: { value: close, configurable: true },
		// jsdom reports a zero-sized box by default; give the dialog deterministic
		// geometry so backdrop coordinates fall outside the boundary.
		getBoundingClientRect: {
			value: () => ({
				x: 100,
				y: 100,
				left: 100,
				top: 100,
				right: 500,
				bottom: 400,
				width: 400,
				height: 300,
			}),
			configurable: true,
		},
	});
	return { element, showModal, close };
};

type Mounted = {
	context: ModalContext;
	dialog: DialogFixture['element'];
	showModal: DialogFixture['showModal'];
	close: DialogFixture['close'];
	dispose: () => void;
};

const mount = async (
	options: ModalContextOptions = {},
	{ connect = true, initiallyOpen = false, assignRefBeforeMount = true } = {},
): Promise<Mounted> => {
	const { element, showModal, close } = createDialogFixture(initiallyOpen);
	if (connect) {
		document.body.appendChild(element);
	}

	let context!: ModalContext;
	const dispose = createRoot(rootDispose => {
		const [created] = createModalContext(options);
		context = created;
		if (assignRefBeforeMount) {
			context.setTargetRef(element);
		}
		return rootDispose;
	});
	await flushEffects();

	return { context, dialog: element, showModal, close, dispose };
};

const dispatchCancel = (dialog: HTMLDialogElement) => {
	const event = new Event('cancel', { cancelable: true });
	dialog.dispatchEvent(event);
	return event;
};

const dispatchClick = (target: HTMLElement, clientX = 0, clientY = 0) => {
	target.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX, clientY }));
};

describe('createModalContext native lifecycle', () => {
	beforeEach(() => {
		document.body.innerHTML = '';
		Object.defineProperty(window.crypto, 'randomUUID', {
			value: () => 'test-modal-id',
			configurable: true,
		});
	});

	it('calls showModal from onMount, not from the ref, and only when connected', async () => {
		const onOpenChange = vi.fn();
		const mounted = await mount({ onOpenChange });

		expect(mounted.showModal).toHaveBeenCalledTimes(1);
		expect(mounted.dialog.open).toBe(true);
		expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(true);
	});

	it('keeps showModal from open() until the element is connected, and tolerates a missing ref', async () => {
		const { context, showModal } = await mount({}, { assignRefBeforeMount: false });

		// No ref was assigned before onMount, so onMount had nothing to open.
		expect(showModal).not.toHaveBeenCalled();

		// A detached ref cannot be opened.
		const detached = document.createElement('dialog');
		context.setTargetRef(detached);
		context.open();
		expect(showModal).not.toHaveBeenCalled();

		// A missing ref is a no-op for both open and close.
		context.setTargetRef(null);
		context.open();
		await expect(context.close()).resolves.toBeUndefined();
	});

	it('supports open -> close -> reopen with onOpenChange and onClose state sync', async () => {
		const onClose = vi.fn();
		const onOpenChange = vi.fn();
		const { context, dialog, showModal, close } = await mount({ onClose, onOpenChange });

		expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(true);

		await context.close();

		expect(close).toHaveBeenCalledTimes(1);
		expect(dialog.open).toBe(false);
		expect(onClose).toHaveBeenCalledTimes(1);
		expect(onOpenChange).toHaveBeenLastCalledWith(false);

		context.open();

		expect(showModal).toHaveBeenCalledTimes(2);
		expect(dialog.open).toBe(true);
		expect(onOpenChange).toHaveBeenLastCalledWith(true);
		expect(onOpenChange.mock.calls).toEqual([[true], [false], [true]]);

		// Closing an already-closed dialog does nothing and resolves.
		await context.close();
		expect(close).toHaveBeenCalledTimes(2);
	});

	it('fires onCancel for Escape and does not preventDefault when not sticky', async () => {
		const onCancel = vi.fn();
		const { dialog } = await mount({ onCancel });

		const event = dispatchCancel(dialog);

		expect(onCancel).toHaveBeenCalledTimes(1);
		expect(event.defaultPrevented).toBe(false);
		expect(dialog.open).toBe(true);
	});

	it('ignores Escape while sticky, without firing onCancel, but still closes explicitly', async () => {
		const onCancel = vi.fn();
		const onClose = vi.fn();
		const { context, dialog } = await mount({ sticky: true, onCancel, onClose });
		expect(context.sticky()).toBe(true);

		const event = dispatchCancel(dialog);

		expect(event.defaultPrevented).toBe(true);
		expect(onCancel).not.toHaveBeenCalled();
		expect(dialog.open).toBe(true);
		expect(onClose).not.toHaveBeenCalled();

		await context.close();
		expect(dialog.open).toBe(false);
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it('allows Escape by default because escapeDismisses defaults to true', async () => {
		const onCancel = vi.fn();
		const { dialog } = await mount({ onCancel });

		const event = dispatchCancel(dialog);

		expect(event.defaultPrevented).toBe(false);
		expect(onCancel).toHaveBeenCalledTimes(1);
		expect(dialog.open).toBe(true);
	});

	it('leaves native cancel unsuppressed with escapeDismisses false (the keyboard guard blocks Escape)', async () => {
		const onCancel = vi.fn();
		const onClose = vi.fn();
		const { context, dialog } = await mount({ escapeDismisses: false, onCancel, onClose });

		const event = dispatchCancel(dialog);

		// Native dismissal is no longer suppressed here; `escapeDismisses={false}`
		// is enforced by the headless controller's keydown guard instead.
		expect(event.defaultPrevented).toBe(false);
		expect(onCancel).toHaveBeenCalledTimes(1);
		expect(dialog.open).toBe(true);

		await context.close();
		expect(dialog.open).toBe(false);
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it('keeps sticky Escape suppression when escapeDismisses is true, without firing onCancel', async () => {
		const onCancel = vi.fn();
		const { dialog } = await mount({ sticky: true, escapeDismisses: true, onCancel });

		const event = dispatchCancel(dialog);

		expect(event.defaultPrevented).toBe(true);
		expect(onCancel).not.toHaveBeenCalled();
		expect(dialog.open).toBe(true);
	});

	it('leaves native cancel unsuppressed when sticky is off even if escapeDismisses is false', async () => {
		const onCancel = vi.fn();
		const { dialog } = await mount({ sticky: false, escapeDismisses: false, onCancel });

		const event = dispatchCancel(dialog);

		expect(event.defaultPrevented).toBe(false);
		expect(onCancel).toHaveBeenCalledTimes(1);
	});

	it('keeps sticky native cancel suppression when both opt-outs are set, with no onCancel and no close', async () => {
		const onCancel = vi.fn();
		const onClose = vi.fn();
		const { context, dialog } = await mount({
			sticky: true,
			escapeDismisses: false,
			onCancel,
			onClose,
		});

		const first = dispatchCancel(dialog);
		const second = dispatchCancel(dialog);

		expect(first.defaultPrevented).toBe(true);
		expect(second.defaultPrevented).toBe(true);
		expect(onCancel).not.toHaveBeenCalled();
		expect(onClose).not.toHaveBeenCalled();
		expect(dialog.open).toBe(true);

		await context.close();
		expect(dialog.open).toBe(false);
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it('closes on a backdrop click by default because clickOutsideDismisses defaults to true', async () => {
		const onClose = vi.fn();
		const { dialog, close } = await mount({ onClose });

		// Backdrop click: target is the dialog, coordinates fall outside its rect.
		dispatchClick(dialog, 50, 50);

		expect(close).toHaveBeenCalledTimes(1);
		expect(dialog.open).toBe(false);
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it('does not dismiss on a click on the dialog empty surface inside its rectangle', async () => {
		const onClose = vi.fn();
		const { dialog, close } = await mount({ onClose });

		// Same dialog target as a backdrop click, but inside the fixture rect.
		dispatchClick(dialog, 300, 200);

		expect(close).not.toHaveBeenCalled();
		expect(dialog.open).toBe(true);
		expect(onClose).not.toHaveBeenCalled();
	});

	it('keeps the dialog open on a backdrop click with clickOutsideDismisses false while explicit close works', async () => {
		const onClose = vi.fn();
		const { context, dialog, close } = await mount({ clickOutsideDismisses: false, onClose });

		// Outside the dialog rectangle, as a native backdrop click.
		dispatchClick(dialog, 50, 50);

		expect(close).not.toHaveBeenCalled();
		expect(dialog.open).toBe(true);
		expect(onClose).not.toHaveBeenCalled();

		await context.close();
		expect(dialog.open).toBe(false);
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it('does not dismiss on clicks inside dialog content', async () => {
		const onClose = vi.fn();
		const { dialog, close } = await mount({ onClose });
		const content = document.createElement('div');
		dialog.appendChild(content);

		dispatchClick(content, 300, 200);

		expect(close).not.toHaveBeenCalled();
		expect(dialog.open).toBe(true);
		expect(onClose).not.toHaveBeenCalled();
	});

	it('does not emit duplicate onOpenChange when the open state is unchanged', async () => {
		const onOpenChange = vi.fn();
		const { context } = await mount({ onOpenChange });

		// open() is a no-op while already open.
		context.open();
		context.open();

		expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(true);
	});

	it('removes native listeners on cleanup', async () => {
		const onClose = vi.fn();
		const onCancel = vi.fn();
		const { dialog, dispose } = await mount({ onClose, onCancel });

		dispose();

		// Native events dispatched after cleanup no longer reach the context.
		dialog.dispatchEvent(new Event('close'));
		dispatchCancel(dialog);
		dispatchClick(dialog);

		expect(onClose).not.toHaveBeenCalled();
		expect(onCancel).not.toHaveBeenCalled();
	});
});
