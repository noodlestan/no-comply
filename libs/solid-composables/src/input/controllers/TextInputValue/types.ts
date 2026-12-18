import type { BaseInputValueProps } from '@no-comply/solid-composables';
import type { Accessor } from 'solid-js';

export type TextInputValueProps = BaseInputValueProps<string> & {
	type?: string;
	placeholder?: string;
	maxLength?: number;
	minLength?: number;
	pattern?: string;
};

export type TextInputValueAPI = {
	$root: {
		value: string;
		type?: string;
		placeholder?: string;
		maxLength?: number;
		minLength?: number;
		pattern?: string;
		onInput: (ev: InputEvent) => void;
		onFocus: (ev: FocusEvent) => void;
		onKeyDown: (ev: KeyboardEvent) => void;
		onKeyUp: (ev: KeyboardEvent) => void;
		onKeyPress: (ev: KeyboardEvent) => void;
	};
	value: Accessor<string>;
	wasTouched: Accessor<boolean>;
};
