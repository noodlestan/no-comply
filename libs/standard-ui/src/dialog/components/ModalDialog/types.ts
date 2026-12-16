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
