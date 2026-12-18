import { Field, TextInput, type TextInputProps } from '@no-comply/standard-ui';
import { type Component, Show } from 'solid-js';

type Props = Pick<TextInputProps, 'value' | 'onValueChange'>;

export const CreatePasswordField: Component<Props> = props => {
	return (
		<Field size="medium" label="Password" required>
			{({ field }) => {
				const feedbackMessage = () => {
					const value = props.value ?? '';
					if (value.length === 0) {
						return 'Password is required.';
					}
					return 'Password must be at least 8 characters and include a number and a symbol.';
				};

				return (
					<>
						<div {...field.$description}>
							Must have a minimum of 8 characters and include at least a number and a symbol.
						</div>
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
							minLength={8}
							pattern="(?=.*[0-9])(?=.*[^A-Za-z0-9]).{8,}"
							{...field.$input}
						/>
					</>
				);
			}}
		</Field>
	);
};
