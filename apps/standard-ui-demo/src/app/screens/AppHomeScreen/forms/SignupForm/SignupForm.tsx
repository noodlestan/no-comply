import { Button, Callout, Field, Flex, Form, Select } from '@no-comply/standard-ui';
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
	onComplete: () => void;
};

export const SignupForm: Component<Props> = props => {
	const [isSubmitting, setIsSubmitting] = createSignal(false);
	const [submitError, setSubmitError] = createSignal<Error>();
	const [signupData, setSignupData] = createSignal<Partial<SignupData>>({});
	const [confirmPassword, setConfirmPassword] = createSignal('');

	const handleSubmit = async (form: { context: { isInvalid: () => boolean } }) => {
		if (form.context.isInvalid()) return;

		const data = signupData();
		const password = data.password ?? '';
		const confirm = confirmPassword();
		const isPasswordValid =
			password.length >= 8 && /[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password);
		if (!data.username || data.username.length < 3) return;
		if (!isPasswordValid) return;
		if (!confirm || confirm !== password) return;

		setIsSubmitting(true);
		setSubmitError(undefined);
		try {
			await mockSubmit({
				username: data.username,
				password,
				referralSource: data.referralSource ?? '',
			});
			props.onComplete();
		} catch (error) {
			setSubmitError(error as Error);
		} finally {
			setIsSubmitting(false);
		}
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
			<Callout variant="info" title="This form is bogus. Nothing leaves the browser." summary="" />
			<Form pending={isSubmitting()} noValidate onSubmit={handleSubmit}>
				{({ form }) => (
					<Flex direction="column" gap="l">
						<Flex direction="column" gap="m">
							<CreateUsernameField
								value={signupData().username}
								onValueChange={handleUsernameChange}
							/>

							<CreatePasswordField
								value={signupData().password}
								onValueChange={handlePasswordChange}
							/>
							<ConfirmPasswordField
								password={signupData().password}
								value={confirmPassword()}
								onValueChange={setConfirmPassword}
							/>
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
							<Flex direction="row">
								<Button {...form.$submitButton}>Submit</Button>
							</Flex>
							<Show when={submitError()}>
								<Callout
									title="Could not submit the form. Please try again."
									summary=""
									variant="danger"
								/>
							</Show>
						</Flex>
					</Flex>
				)}
			</Form>
		</Flex>
	);
};
