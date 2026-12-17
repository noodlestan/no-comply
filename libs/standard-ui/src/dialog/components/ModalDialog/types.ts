import type {
	ModalDialogAPI as HeadlessModalDialogAPI,
	ModalDialogProps as HeadlessModalDialogProps,
	ModalDialogMixinAPI,
	SurfaceAPI,
} from '@no-comply/solid-composables';

export type ModalDialogSize = 's' | 'm' | 'l';

export type ModalDialogChildrenProps = {
	dialog: ModalDialogAPI;
	surface: SurfaceAPI;
};

export type ModalDialogProps = HeadlessModalDialogProps & {
	/**
	 * Keeps the dialog open on Escape when set. Defaults to `false`; explicit
	 * `close()` still works. Suppresses the current native `cancel` request by
	 * calling `preventDefault()` on it; native `cancel` semantics still apply to
	 * later requests. This behaviour is deliberately unchanged and is distinct
	 * from `escapeDismisses={false}`, which blocks the key itself.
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
	 * `onCancel` callback. Unlike `sticky`, which only suppresses one native
	 * close request, this blocks the key regardless of user activation. Explicit
	 * `close()` still works.
	 */
	escapeDismisses?: boolean;
	/**
	 * Whether clicking the backdrop area closes the dialog. Defaults to `true`;
	 * set to `false` to ignore backdrop clicks. Clicks on dialog content are ignored.
	 */
	clickOutsideDismisses?: boolean;
	size?: ModalDialogSize;
	/**
	 * Opt into portalling the dialog into `document.body` via `Portal`.
	 *
	 * Defaults to `false`: native `showModal()` already renders in the top layer,
	 * which solves stacking. Enable `portal` to escape ancestor CSS inheritance
	 * and accidental outer-`<form>` submission.
	 */
	portal?: boolean;
};

export type ModalDialogAPI = {
	_surface: HeadlessModalDialogAPI['$root'] &
		ModalDialogMixinAPI['$root'] & {
			variant: 'dialog';
		};
	$label: HeadlessModalDialogAPI['$label'];
	$description: HeadlessModalDialogAPI['$description'];
	context: HeadlessModalDialogAPI['context'];
	contextValue: HeadlessModalDialogAPI['contextValue'];
};
