// @vitest-environment jsdom

import { createRoot } from 'solid-js';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { createModalDialog } from './createModalDialog';
import type { ModalDialogProps } from './types';

// The guard lives in the controller. Its collaborators are mocked so the suite
// stays focused on keyboard dismissal (and avoids loading other packages' JSX).
vi.mock('../../../focus', () => ({
	createFocusTrap: () => ({}),
	FOCUS_TRAP_PROPS: [],
}));
vi.mock('@no-comply/solid-accessibility', () => ({
	createAriaDialog: () => ({ $root: {}, $label: {}, $description: {} }),
	ARIA_DIALOG_PROPS: [],
}));
vi.mock('@no-comply/solid-contexts', () => {
	const shim = (props: unknown) => props;
	return {
		MODAL_CONTEXT_OPTIONS: [],
		createExposable: (_name: string, props: object) => [props, undefined, shim],
		exposeAPI: (_exposable: unknown, _keys: unknown, api: unknown) => api,
		createModalContext: (options: { sticky?: boolean } = {}) => {
			let target: HTMLDialogElement | undefined;
			return [
				{
					type: 'modal',
					id: 'test-modal',
					setTargetRef: (el: HTMLDialogElement | null) => {
						target = el ?? undefined;
					},
					sticky: () => Boolean(options.sticky),
					open: () => {
						if (target && !target.open) {
							target.showModal();
						}
					},
					close: async () => {
						if (target?.open) {
							target.close();
						}
					},
				},
			];
		},
	};
});

const flushEffects = () => Promise.resolve();

const getRoot = (api: ReturnType<typeof createModalDialog>) =>
	api.$root as typeof api.$root & {
		onKeyDown?: (ev: KeyboardEvent) => void;
		tabIndex?: number;
	};

type Mounted = {
	api: ReturnType<typeof createModalDialog>;
	dialog: HTMLDialogElement;
	dispose: () => void;
};

const mount = async (props: ModalDialogProps = {}): Promise<Mounted> => {
	const dialog = document.createElement('dialog');
	document.body.appendChild(dialog);
	const showModal = vi.fn(() => {
		dialog.open = true;
	});
	const close = vi.fn(() => {
		dialog.open = false;
		dialog.dispatchEvent(new Event('close'));
	});
	Object.defineProperties(dialog, {
		showModal: { value: showModal, configurable: true },
		close: { value: close, configurable: true },
	});

	let api!: ReturnType<typeof createModalDialog>;
	const dispose = createRoot(rootDispose => {
		api = createModalDialog(props);
		api.context.setTargetRef(dialog);
		return rootDispose;
	});
	await flushEffects();

	api.context.open();
	const root = getRoot(api);
	if (typeof root.onKeyDown === 'function') {
		dialog.onkeydown = root.onKeyDown;
	}

	return { api, dialog, dispose };
};

const pressEscape = (dialog: HTMLDialogElement) => {
	const event = new KeyboardEvent('keydown', { key: 'Escape', cancelable: true, bubbles: true });
	dialog.dispatchEvent(event);
	return event;
};

describe('createModalDialog Escape keyboard guard', () => {
	beforeEach(() => {
		document.body.innerHTML = '';
	});

	it('blocks repeated Escape with escapeDismisses false while leaving the dialog open', async () => {
		const { api, dialog, dispose } = await mount({ escapeDismisses: false });
		const cancel = vi.fn();
		dialog.addEventListener('cancel', cancel);

		expect(dialog.open).toBe(true);

		const first = pressEscape(dialog);
		const second = pressEscape(dialog);

		expect(first.defaultPrevented).toBe(true);
		expect(second.defaultPrevented).toBe(true);
		expect(cancel).not.toHaveBeenCalled();
		expect(dialog.open).toBe(true);

		await api.context.close();
		expect(dialog.open).toBe(false);

		dispose();
	});

	it('leaves Escape alone when escapeDismisses is at its default', async () => {
		const { dialog, dispose } = await mount();

		const event = pressEscape(dialog);

		expect(event.defaultPrevented).toBe(false);
		expect(dialog.open).toBe(true);

		dispose();
	});

	it('ignores non-Escape keys when escapeDismisses is false', async () => {
		const { dialog, dispose } = await mount({ escapeDismisses: false });

		const event = new KeyboardEvent('keydown', { key: 'Enter', cancelable: true, bubbles: true });
		dialog.dispatchEvent(event);

		expect(event.defaultPrevented).toBe(false);

		dispose();
	});

	it('composes the focus fallback tab index only for the opt-in trap', async () => {
		const plain = await mount();
		expect(getRoot(plain.api).tabIndex).toBeUndefined();
		plain.dispose();

		const trapped = await mount({ trapFocus: true, focusable: true });
		expect(getRoot(trapped.api).tabIndex).toBe(0);
		trapped.dispose();

		const nonFocusable = await mount({ trapFocus: true, focusable: false });
		expect(getRoot(nonFocusable.api).tabIndex).toBe(-1);
		nonFocusable.dispose();
	});
});
