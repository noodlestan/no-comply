import { Field, TextInput, type TextInputProps } from '@no-comply/standard-ui';
import { type Component, Show } from 'solid-js';

type Props = Pick<TextInputProps, 'value' | 'onValueChange'>;

export const CreateUsernameField: Component<Props> = props => {
	return (
		<Field size="medium" label="Username" required>
			{({ field }) => {
				const feedbackMessage = () => {
					const value = props.value ?? '';
					if (value.length === 0) {
						return 'Username is required.';
					}
					return 'Username must be at least 3 characters.';
				};

				return (
					<>
						<div {...field.$description}>Will be visible by other users.</div>
						<Show when={field.hasFeedback()}>
							<div {...field.$feedback} style={{ color: 'hsla(var(--data-error-fg-color), 1)' }}>
								{feedbackMessage()}
							</div>
						</Show>
						<TextInput
							size="medium"
							value={props.value}
							onValueChange={props.onValueChange}
							minLength={3}
							{...field.$input}
						/>
					</>
				);
			}}
		</Field>
	);
};
