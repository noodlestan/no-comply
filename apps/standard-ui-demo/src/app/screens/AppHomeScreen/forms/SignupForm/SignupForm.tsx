import { Button, Callout, CloseButton, Field, Flex, Form, Select } from '@no-comply/standard-ui';
import { type Component, For, Show, createSignal } from 'solid-js';

import { ConfirmPasswordField, CreatePasswordField, CreateUsernameField } from '../../fields';

import { mockSubmit } from './private';
import type { SignupData } from './types';

const REFERRAL_SOURCES = [
	'Search engine',
	'Social media',
	'Friend or colleague',
	'Advertisement',
	'Other',
];

type Props = {
	onCancel: () => void;
	onComplete: () => void;
};

export const SignupForm: Component<Props> = props => {
	const [isSubmitting, setIsSubmitting] = createSignal(false);
	const [submitError, setSubmitError] = createSignal<Error>();
	const [signupData, setSignupData] = createSignal<Partial<SignupData>>({});
	const [confirmPassword, setConfirmPassword] = createSignal<string>();

	const handleSubmit = async () => {
		setIsSubmitting(true);
		try {
			await mockSubmit(signupData() as SignupData);
			props.onComplete();
		} catch (error) {
			setSubmitError(error as Error);
			setIsSubmitting(false);
		}
	};

	const handleCancel = () => {
		props.onCancel();
	};

	const handleUsernameChange = (value: string) =>
		setSignupData(prev => ({
			...prev,
			username: value,
		}));

	const handlePasswordChange = (value: string) =>
		setSignupData(prev => ({
			...prev,
			password: value,
		}));

	const handleReferralSourceChange = (value: string) =>
		setSignupData(prev => ({
			...prev,
			referralSource: value,
		}));

	return (
		<Flex direction="column" gap="l">
			<CloseButton label="Cancel" onPress={handleCancel} />
			<Form pending={isSubmitting()} noValidate onSubmit={handleSubmit}>
				{({ form }) => (
					<Flex direction="column" gap="l">
						<Flex direction="column" gap="m">
							<CreateUsernameField
								value={signupData().email}
								onValueChange={handleUsernameChange}
							/>

							<CreatePasswordField
								value={signupData().password}
								onValueChange={handlePasswordChange}
							/>
							<ConfirmPasswordField value={confirmPassword()} onValueChange={setConfirmPassword} />
							<Field label="Referral source">
								{({ field }) => (
									<Select
										id={field.$input.id}
										value={signupData().referralSource ?? ''}
										onValueChange={handleReferralSourceChange}
									>
										<option value="">Select an option</option>
										<For each={REFERRAL_SOURCES}>
											{source => <option value={source}>{source}</option>}
										</For>
									</Select>
								)}
							</Field>
						</Flex>
						<Flex direction="column" gap="m">
							<Button {...form.$submitButton}>Submit</Button>
							<Show when={submitError()}>
								<Callout
									title={submitError()?.message as string}
									variant="warning"
									summary="Lorem ipsum"
								/>
							</Show>
						</Flex>
					</Flex>
				)}
			</Form>
		</Flex>
	);
};
