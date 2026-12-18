import type { ModalContext } from '@no-comply/solid-contexts';
import { Button, Display, Flex, ModalDialog, ToastMessage } from '@no-comply/standard-ui';
import { type Component, Show, createSignal } from 'solid-js';

import { AppScreenLayout } from '../AppScreenLayout';

type Props = {
	onQuit: () => void;
};

export const HomeScreen: Component<Props> = props => {
	const [isQuitDialogOpen, setIsQuitDialogOpen] = createSignal(false);

	const handleQuitRequest = () => {
		setIsQuitDialogOpen(true);
	};

	const handleQuitCancel = async (context: ModalContext) => {
		await context.close();
		setIsQuitDialogOpen(false);
	};

	const handleQuitConfirm = async (context: ModalContext) => {
		await context.close();
		setIsQuitDialogOpen(false);
		props.onQuit();
	};

	return (
		<AppScreenLayout title="Home">
			<Flex direction="column" gap="l">
				<Display level={3}>Welcome</Display>
				<ToastMessage variant="info" title="Signup completed successfully." summary="" />
				<Flex direction="row">
					<Button variant="secondary" intent="negative" onPress={handleQuitRequest}>
						Quit
					</Button>
				</Flex>
			</Flex>
			<Show when={isQuitDialogOpen()}>
				<ModalDialog
					size="s"
					trapFocus
					onClose={() => {
						setIsQuitDialogOpen(false);
					}}
				>
					{({ dialog }) => (
						<>
							<Display level={2} {...dialog.$label}>
								Are you sure you want to quit?
							</Display>
							<Button
								variant="primary"
								intent="negative"
								onPress={() => handleQuitConfirm(dialog.context)}
							>
								Quit
							</Button>
							<Button variant="secondary" onPress={() => handleQuitCancel(dialog.context)}>
								Cancel
							</Button>
						</>
					)}
				</ModalDialog>
			</Show>
		</AppScreenLayout>
	);
};
