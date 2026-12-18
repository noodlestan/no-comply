import { Field, TextInput, type TextInputProps } from '@no-comply/standard-ui';
import { type Component, Show } from 'solid-js';

type Props = Pick<TextInputProps, 'value' | 'onValueChange'>;

export const ConfirmPasswordField: Component<Props> = props => {
	return (
		<Field size="medium" label="Confirm password" required>
			{({ field }) => (
				<>
					<Show when={field.hasFeedback()}>
						<div {...field.$feedback}>
							{field.context.isInvalid() ? 'Please confirm your password.' : ''}
						</div>
					</Show>
					<TextInput
						type="password"
						size="medium"
						value={props.value}
						onValueChange={props.onValueChange}
						{...field.$input}
					/>
				</>
			)}
		</Field>
	);
};
