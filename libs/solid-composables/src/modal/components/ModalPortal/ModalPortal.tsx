/* eslint-disable solid/reactivity */
import { ModalContextProvider } from '@no-comply/solid-contexts';
import { type ParentComponent, Show } from 'solid-js';
import { Portal } from 'solid-js/web';

import type { ModalPortalProps } from './types';

export const ModalPortal: ParentComponent<ModalPortalProps> = props => {
	// The provider is shared by both hosts so `useModal()` resolves to the same
	// modal context inside dialog children regardless of portalling.
	const host = () => (
		<ModalContextProvider context={props.context}>{props.children}</ModalContextProvider>
	);

	return (
		<Show when={props.portal} fallback={host()}>
			<Portal>{host()}</Portal>
		</Show>
	);
};
