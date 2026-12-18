import { Button, Display, Flex, ModalDialog } from '@no-comply/standard-ui';
import { type Component, Show, createSignal } from 'solid-js';

import { BasePage } from '../../../../templates';
import { SignupForm } from '../../forms';

export const SignupPage: Component = () => {
	const [isSignedIn, setIsSignedIn] = createSignal(false);
	const [isQuitDialogOpen, setIsQuitDialogOpen] = createSignal(false);

	const handleFormCancel = () => {
		console.info('cancel');
	};

	const handleFormComplete = () => {
		setIsSignedIn(true);
	};

	const handleQuitRequest = () => {
		setIsQuitDialogOpen(true);
	};

	const handleQuitCancel = () => {
		setIsQuitDialogOpen(false);
	};

	const handleQuitConfirm = () => {
		setIsQuitDialogOpen(false);
		setIsSignedIn(false);
	};

	return (
		<BasePage title="Signup">
			<Show
				when={isSignedIn()}
				fallback={<SignupForm onCancel={handleFormCancel} onComplete={handleFormComplete} />}
			>
				<Flex direction="column" gap="l">
					<Display level={3}>You are signed in.</Display>
					<p>Signup completed successfully.</p>
					<Button variant="secondary" intent="negative" onPress={handleQuitRequest}>
						Quit
					</Button>
				</Flex>
			</Show>
			<Show when={isQuitDialogOpen()}>
				<ModalDialog size="s" trapFocus onClose={handleQuitCancel}>
					{({ dialog }) => {
						const handleConfirm = () => {
							dialog.context.close().then(() => {
								handleQuitConfirm();
							});
						};

						const handleCancel = () => {
							dialog.context.close().then(() => {
								handleQuitCancel();
							});
						};

						return (
							<>
								<Display level={2} {...dialog.$label}>
									Are you sure you want to quit?
								</Display>
								<Button variant="primary" intent="negative" onPress={handleConfirm}>
									Quit
								</Button>
								<Button variant="secondary" onPress={handleCancel}>
									Cancel
								</Button>
							</>
						);
					}}
				</ModalDialog>
			</Show>
		</BasePage>
	);
};
