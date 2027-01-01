import type {
	AriaGenericPressableAPI,
	AriaPressableAPI,
	AriaPressableProps,
	PressableRoleName,
} from '@no-comply/solid-accessibility';
import type { PressEventHandlers } from '@no-comply/solid-primitives';

export type PressableProps = AriaPressableProps &
	PressEventHandlers & {
		/**
		 * Opt out of handled keyboard activation: let the native click happen
		 * (submit/navigation/selection) and fire `onPress` exactly once at
		 * keydown. Consumers must not duplicate the action across channels:
		 * put the action in `onPress` XOR the native handler. Programmatic
		 * `.click()` (detail 0) will not fire `onPress` in this mode.
		 */
		nativePress?: boolean;
	};

type PressableRoot = {
	onClick: (ev: MouseEvent) => void;
	onKeyDown: (ev: KeyboardEvent) => void;
};

export type PressableAPI<T extends PressableRoleName = PressableRoleName> = {
	$root: AriaPressableAPI<T>['$root'] & PressableRoot;
};

export type GenericPressableAPI = {
	$root: AriaGenericPressableAPI['$root'] & PressableRoot;
};
