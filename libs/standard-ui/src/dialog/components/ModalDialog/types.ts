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
	 * `close()` still works. An independent opt-out with the same effect on
	 * Escape as `escapeDismisses={false}`: either flag alone suppresses Escape.
	 */
	sticky?: boolean;
	/**
	 * Whether Escape closes the dialog. Defaults to `true`, preserving native
	 * `<dialog>` cancellation; set to `false` to ignore Escape. Independent of
	 * `sticky`, with no precedence between them.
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
