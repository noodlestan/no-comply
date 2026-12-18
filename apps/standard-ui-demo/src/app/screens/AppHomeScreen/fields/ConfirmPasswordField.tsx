import { Field, TextInput, type TextInputProps } from '@no-comply/standard-ui';
import { type Component, Show, createEffect } from 'solid-js';

type Props = Pick<TextInputProps, 'value' | 'onValueChange'> & {
	password?: string;
};

export const ConfirmPasswordField: Component<Props> = props => {
	return (
		<Field size="medium" label="Confirm password" required>
			{({ field }) => {
				let inputRef: HTMLInputElement | undefined;

				const syncValidity = () => {
					if (!inputRef) return;
					const value = inputRef.value;
					const mismatch = value.length > 0 && value !== (props.password ?? '');
					inputRef.setCustomValidity(mismatch ? 'Passwords do not match.' : '');
				};

				createEffect(() => {
					// Track password and value so confirm validity updates when either changes.
					const password = props.password;
					const value = props.value;
					if (inputRef) {
						const mismatch = (value ?? '').length > 0 && (value ?? '') !== (password ?? '');
						inputRef.setCustomValidity(mismatch ? 'Passwords do not match.' : '');
					}
				});

				const { ref: fieldRef, onInput: fieldOnInput, ...fieldInputRest } = field.$input;
				const ref = (el: HTMLElement) => {
					inputRef = el as HTMLInputElement;
					syncValidity();
					fieldRef(el);
				};
				const onInput = () => {
					syncValidity();
					fieldOnInput();
				};

				const feedbackMessage = () => {
					const value = props.value ?? '';
					if (value.length === 0) {
						return 'Please confirm your password.';
					}
					if (value !== (props.password ?? '')) {
						return 'Passwords do not match.';
					}
					return 'Please confirm your password.';
				};

				return (
					<>
						<Show when={field.hasFeedback()}>
							<div {...field.$feedback} style={{ color: 'hsla(var(--data-error-fg-color), 1)' }}>
								{feedbackMessage()}
							</div>
						</Show>
						<TextInput
							type="password"
							size="medium"
							value={props.value}
							onValueChange={props.onValueChange}
							{...fieldInputRest}
							{...({ ref, onInput } as Record<string, unknown>)}
						/>
					</>
				);
			}}
		</Field>
	);
};
