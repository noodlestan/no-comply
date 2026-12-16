import { Button, Flex, Text } from '@no-comply/standard-ui';
import { type Component, type JSX, Show, createSignal, onCleanup, onMount } from 'solid-js';

export const MODAL_DIALOG_DEMO_CLOSE = 'modal-dialog-demo:close';

type Props = {
	children?: JSX.Element;
};

export const ModalDialogDemo: Component<Props> = props => {
	const [show, setShow] = createSignal(false);
	const [log, setLog] = createSignal('closed');

	const open = () => {
		setLog('opening');
		setShow(true);
	};

	const closeImmediately = () => {
		setLog('closed (immediate)');
		setShow(false);
	};

	const handleClose = () => {
		setLog('closed');
		setShow(false);
	};

	onMount(() => {
		document.addEventListener(MODAL_DIALOG_DEMO_CLOSE, handleClose);
		onCleanup(() => document.removeEventListener(MODAL_DIALOG_DEMO_CLOSE, handleClose));
	});

	return (
		<Flex direction="column" gap="m">
			<Flex direction="row" align="center" gap="m" wrap>
				<Button onPress={open}>Open</Button>
				<Button variant="secondary" onPress={closeImmediately}>
					Close (immediate)
				</Button>
				<Text>{log()}</Text>
			</Flex>
			<Show when={show()}>{props.children}</Show>
		</Flex>
	);
};
