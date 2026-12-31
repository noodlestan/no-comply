import { FORCED_DELAY } from '../../../../../../env';
import type { ComponentDocsData } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const data = {
	Badge: {
		examples: [
			{
				title: 'Basic usage',
				tsx: `<Flex padding="l" direction="row" gap="m" align="center" wrap>
					<Badge tsx-view-target>New</Badge>
				</Flex>`,
			},
			{
				title: 'All colors',
				lockedProps: ['color'],
				tsx: `<Flex padding="l" direction="row" gap="m" align="center" wrap>
					<Badge tsx-view-target color="neutral">neutral</Badge>
					<Badge tsx-view-target color="color-1">color-1</Badge>
					<Badge tsx-view-target color="color-2">color-2</Badge>
					<Badge tsx-view-target color="color-3">color-3</Badge>
					<Badge tsx-view-target color="color-4">color-4</Badge>
					<Badge tsx-view-target color="color-5">color-5</Badge>
					<Badge tsx-view-target color="color-6">color-6</Badge>
					<Badge tsx-view-target color="color-7">color-7</Badge>
				</Flex>`,
			},
			{
				title: 'All sizes',
				lockedProps: ['size'],
				tsx: `<Flex padding="l" direction="row" gap="m" align="center" wrap>
					<Badge tsx-view-target size="small">Small</Badge>
					<Badge tsx-view-target size="normal">Normal</Badge>
					<Badge tsx-view-target size="medium">Medium</Badge>
					<Badge tsx-view-target size="large">Large</Badge>
				</Flex>`,
			},
		],
	},
	Button: {
		examples: [
			{
				title: 'Basic usage',
				// description: 'description',
				tsx: `<Flex padding="l" direction="row" wrap>
					<Button tsx-view-target intent="negative" onPress={() => console.log("!")}>Close</Button>
				</Flex>`,
			},
			{
				title: 'All sizes',
				// description: 'description',
				lockedProps: ['size'],
				tsx: `<Flex padding="l" direction="row" gap="m" align="center" wrap>
					<Button tsx-view-target size="small">Small</Button>
					<Button tsx-view-target size="normal">Normal</Button>
					<Button tsx-view-target size="large">Large</Button>
				</Flex>`,
			},
			{
				title: 'All variants',
				// description: 'description',
				lockedProps: ['variant'],
				tsx: `<Flex padding="l" direction="row" gap="m" align="center" wrap>
					<Button tsx-view-target variant="primary">Primary</Button>
					<Button tsx-view-target variant="secondary">Secondary</Button>
					<Button tsx-view-target variant="plain">Plain</Button>
				</Flex>`,
			},
			{
				title: 'All intents',
				// description: 'description',
				lockedProps: ['intent'],
				tsx: `<Flex padding="l" direction="row" gap="m" align="center" wrap>
					<Button tsx-view-target intent="positive">Positive</Button>
					<Button tsx-view-target intent="negative">Negative</Button>
					<Button tsx-view-target intent="neutral">Neutral</Button>
				</Flex>`,
			},
		],
	},
	FieldFeedback: {
		examples: [
			{
				title: 'Basic usage',
				description:
					'Field feedback always renders in the semantic error colour; there are no colour or size variants.',
				tsx: `<Flex padding="l" direction="column" wrap>
					<FieldFeedback tsx-view-target>Password must be at least 8 characters.</FieldFeedback>
				</Flex>`,
			},
		],
	},
	ModalDialog: {
		examples: [
			{
				title: 'Basic usage',
				description:
					'Native showModal() does not trap focus to the application, but it makes the rest of the application inert; Tab can only leave the page for browser chrome. onClose updates the harness so the dialog unmounts and reopens via Confirm, Cancel, or Escape.',
				tsx: `<Flex padding="m" direction="column" gap="m">
					<ModalDialogDemo>
						<ModalDialog tsx-view-target onClose={() => document.dispatchEvent(new Event('modal-dialog-demo:close'))} children={({ dialog }) => (
							<Flex padding="m" direction="column" gap="m">
								<Display level={3} {...dialog.$label}>Modal dialog</Display>
								<Button variant="primary" onPress={() => dialog.context.close()}>Confirm</Button>
								<Button variant="secondary" onPress={() => dialog.context.close()}>Cancel</Button>
							</Flex>
						)} />
					</ModalDialogDemo>
				</Flex>`,
			},
			{
				title: 'All sizes',
				lockedProps: ['size'],
				description:
					'size sets the dialog width. Each trigger opens a dialog at s, m, or l so the three widths can be compared one after another.',
				tsx: `<Flex padding="m" direction="column" gap="m">
					<ModalDialogDemo label="Small">
						<ModalDialog tsx-view-target size="s" focusable onClose={() => document.dispatchEvent(new Event('modal-dialog-demo:close'))} children={({ dialog }) => (
							<Flex padding="m" direction="column" gap="m">
								<Display level={4} {...dialog.$label}>Small</Display>
								<Button variant="secondary" onPress={() => dialog.context.close()}>Cancel</Button>
							</Flex>
						)} />
					</ModalDialogDemo>
					<ModalDialogDemo label="Medium">
						<ModalDialog tsx-view-target size="m" focusable onClose={() => document.dispatchEvent(new Event('modal-dialog-demo:close'))} children={({ dialog }) => (
							<Flex padding="m" direction="column" gap="m">
								<Display level={3} {...dialog.$label}>Medium</Display>
								<Button variant="secondary" onPress={() => dialog.context.close()}>Cancel</Button>
							</Flex>
						)} />
					</ModalDialogDemo>
					<ModalDialogDemo label="Large">
						<ModalDialog tsx-view-target size="l" focusable onClose={() => document.dispatchEvent(new Event('modal-dialog-demo:close'))} children={({ dialog }) => (
							<Flex padding="m" direction="column" gap="m">
								<Display level={2} {...dialog.$label}>Large</Display>
								<Button variant="secondary" onPress={() => dialog.context.close()}>Cancel</Button>
							</Flex>
						)} />
					</ModalDialogDemo>
				</Flex>`,
			},
			{
				title: 'Sticky',
				description:
					'The first Escape press is ignored. Native cancel semantics can let a later press close the dialog; Confirm and Cancel are the explicit dismissals.',
				tsx: `<Flex padding="m" direction="column" gap="m">
					<ModalDialogDemo>
						<ModalDialog tsx-view-target sticky onClose={() => document.dispatchEvent(new Event('modal-dialog-demo:close'))} children={({ dialog }) => (
							<Flex padding="m" direction="column" gap="m">
								<Display level={3} {...dialog.$label}>Sticky dialog</Display>
								<Text>The first Escape is ignored; a later press may close via native cancel. Confirm and Cancel close explicitly.</Text>
								<Button variant="primary" onPress={() => dialog.context.close()}>Confirm</Button>
								<Button variant="secondary" onPress={() => dialog.context.close()}>Cancel</Button>
							</Flex>
						)} />
					</ModalDialogDemo>
				</Flex>`,
			},
			{
				title: 'Escape dismissal opt-out',
				description:
					'escapeDismisses={false} blocks the Escape key itself: press Escape twice or more and the dialog stays open. Confirm and Cancel still close it.',
				tsx: `<Flex padding="m" direction="column" gap="m">
					<ModalDialogDemo>
						<ModalDialog tsx-view-target escapeDismisses={false} onClose={() => document.dispatchEvent(new Event('modal-dialog-demo:close'))} children={({ dialog }) => (
							<Flex padding="m" direction="column" gap="m">
								<Display level={3} {...dialog.$label}>Escape opt-out dialog</Display>
								<Text>Press Escape repeatedly: the keydown is blocked before any native cancel, so the dialog stays open. Use the buttons below to close.</Text>
								<Button variant="primary" onPress={() => dialog.context.close()}>Confirm</Button>
								<Button variant="secondary" onPress={() => dialog.context.close()}>Cancel</Button>
							</Flex>
						)} />
					</ModalDialogDemo>
				</Flex>`,
			},
			{
				title: 'Click-outside dismissal opt-out',
				description:
					'clickOutsideDismisses={false} keeps the dialog open on backdrop clicks, while Confirm and Cancel still close it.',
				tsx: `<Flex padding="m" direction="column" gap="m">
					<ModalDialogDemo>
						<ModalDialog tsx-view-target clickOutsideDismisses={false} onClose={() => document.dispatchEvent(new Event('modal-dialog-demo:close'))} children={({ dialog }) => (
							<Flex padding="m" direction="column" gap="m">
								<Display level={3} {...dialog.$label}>Click-outside opt-out dialog</Display>
								<Text>Backdrop clicks are ignored; use the buttons below.</Text>
								<Button variant="primary" onPress={() => dialog.context.close()}>Confirm</Button>
								<Button variant="secondary" onPress={() => dialog.context.close()}>Cancel</Button>
							</Flex>
						)} />
					</ModalDialogDemo>
				</Flex>`,
			},
			{
				title: 'Opt-in focus trap',
				description:
					'trapFocus traps focus to the dialog and does not let it leave the application; there is no tabbing into user-agent interactive elements. Two text inputs and two side-by-side buttons give four controls to Tab through, so the trap is easy to observe. focusable is inert without trapFocus; with it, the dialog container also joins the tab cycle.',
				tsx: `<Flex padding="m" direction="column" gap="m">
					<ModalDialogDemo>
						<ModalDialog tsx-view-target trapFocus onClose={() => document.dispatchEvent(new Event('modal-dialog-demo:close'))} children={({ dialog }) => (
							<Flex padding="m" direction="column" gap="m">
								<Display level={3} {...dialog.$label}>Opt-in focus trap</Display>
								<Text>Tab through four controls; focus stays inside the dialog.</Text>
								<TextInput placeholder="First field" aria-label="First field" />
								<TextInput placeholder="Second field" aria-label="Second field" />
								<Flex direction="row" gap="m">
									<Button variant="primary" onPress={() => dialog.context.close()}>Confirm</Button>
									<Button variant="secondary" onPress={() => dialog.context.close()}>Cancel</Button>
								</Flex>
							</Flex>
						)} />
					</ModalDialogDemo>
				</Flex>`,
			},
			{
				title: 'Nested form (portal isolation)',
				description:
					'With portal enabled, a dialog rendered inside a form keeps its submit button from submitting the outer form.',
				tsx: `<Flex padding="m" direction="column" gap="m">
					<ModalDialogDemo>
						<form onSubmit={(ev) => { ev.preventDefault(); window.__portalOuterSubmits = (window.__portalOuterSubmits || 0) + 1; }}>
							<Text>Outer form — submitting it is a failure.</Text>
							<ModalDialog tsx-view-target portal onClose={() => document.dispatchEvent(new Event('modal-dialog-demo:close'))} children={({ dialog }) => (
								<Flex padding="m" direction="column" gap="m">
									<Display level={3} {...dialog.$label}>Nested form dialog</Display>
									<Text>The submit button below belongs to the dialog, isolated from the outer form by the portal.</Text>
									<button type="submit" onClick={() => { window.__portalInnerClicks = (window.__portalInnerClicks || 0) + 1; }}>Submit inner</button>
									<Button variant="secondary" onPress={() => dialog.context.close()}>Cancel</Button>
								</Flex>
							)} />
						</form>
					</ModalDialogDemo>
				</Flex>`,
			},
			{
				title: 'onOpenChange',
				description:
					'onOpenChange reports native open-state transitions from showModal() and close().',
				tsx: `<Flex padding="m" direction="column" gap="m">
					<ModalDialogDemo>
						<ModalDialog tsx-view-target onOpenChange={(open) => console.log('open:', open)} onClose={() => document.dispatchEvent(new Event('modal-dialog-demo:close'))} children={({ dialog }) => (
							<Flex padding="m" direction="column" gap="m">
								<Display level={3} {...dialog.$label}>Open-state changes</Display>
								<Button variant="primary" onPress={() => dialog.context.close()}>Confirm</Button>
							</Flex>
						)} />
					</ModalDialogDemo>
				</Flex>`,
			},
		],
	},
	CloseButton: {
		examples: [
			{
				title: 'Basic usage',
				// description: 'description',
				tsx: `<Flex padding="l" direction="row" align="center" justify="center" flex={1} wrap>
					<CloseButton tsx-view-target intent="negative" onPress={() => console.log("!")} label="Close"/>
				</Flex>`,
			},
			{
				title: 'Label',
				description: 'label is mandatory on close buttons',
				lockedProps: ['size'],
				tsx: `<CloseButton tsx-view-target size="small" label="Small"/>`,
			},
			{
				title: 'All sizes',
				// description: 'description',
				lockedProps: ['size'],
				tsx: `<Flex padding="l" direction="row" gap="m" align="center" wrap>
					<CloseButton tsx-view-target size="small" label="Small"/>
					<CloseButton tsx-view-target size="normal" label="Normal"/>
					<CloseButton tsx-view-target size="large" label="Large"/>
				</Flex>`,
			},
			{
				title: 'All intents',
				// description: 'description',
				lockedProps: ['intent'],
				tsx: `<Flex padding="l" direction="row" gap="m" align="center" wrap>
					<CloseButton tsx-view-target intent="positive" label="Positive"/>
					<CloseButton tsx-view-target intent="negative" label="Negative"/>
					<CloseButton tsx-view-target intent="neutral" label="Neutral"/>
				</Flex>`,
			},
		],
	},
	SegmentedButton: {
		examples: [
			{
				title: 'Basic usage',
				tsx: `<SegmentedButton tsx-view-target value="top" onValueChange={(value) => console.log('Changed:', value)}>
					<SegmentedButtonItem value="top">top</SegmentedButtonItem>
					<SegmentedButtonItem value="middle">middle</SegmentedButtonItem>
					<SegmentedButtonItem value="bottom">bottom</SegmentedButtonItem>
				</SegmentedButton>`,
			},
		],
	},
	InputText: {
		examples: [
			{
				title: 'Basic usage',
				tsx: `<InputText tsx-view-target value="top" onValueChange={(value) => console.log('Changed:', value)}/>`,
			},
		],
	},
	ExpandButton: {
		examples: [
			{
				title: 'Basic usage',
				// description: 'description',
				tsx: `<Flex padding="l" direction="row" align="center" justify="center" flex={1} wrap>
					<ExpandButton tsx-view-target
						expanded={false}
						labels={{on: 'Show', off: 'Hide'}}
						onPress={() => console.log('Pressed')}
						controls="#sidebar"
						size="large"
						variant="primary"
					/>
					<ExpandButton tsx-view-target
						expanded={true}
						labels={{on: 'Show', off: 'Hide'}}
						onPress={() => console.log('Pressed')}
						controls="#sidebar"
						intent="negative"
					/>
				</Flex>`,
			},
			{
				title: 'Label',
				description: 'label is mandatory on close buttons',
				lockedProps: ['size'],
				tsx: `<ExpandButton tsx-view-target
						expanded={false}
						labels={{on: 'Show', off: 'Hide'}}
						onPress={() => console.log('Pressed')}
						controls="#sidebar"
						size="large"
						variant="primary"
					/>`,
			},
			{
				title: 'All sizes',
				// description: 'description',
				lockedProps: ['size'],
				tsx: `<Flex padding="l" direction="row" gap="m" align="center" wrap>
					<CloseButton tsx-view-target size="small" label="Small"/>
					<CloseButton tsx-view-target size="normal" label="Normal"/>
					<CloseButton tsx-view-target size="large" label="Large"/>
				</Flex>`,
			},
			{
				title: 'All intents',
				// description: 'description',
				lockedProps: ['intent'],
				tsx: `<Flex padding="l" direction="row" gap="m" align="center" wrap>
					<CloseButton tsx-view-target intent="positive" label="Positive"/>
					<CloseButton tsx-view-target intent="negative" label="Negative"/>
					<CloseButton tsx-view-target intent="neutral" label="Neutral"/>
				</Flex>`,
			},
		],
	},
};

export const fetchComponentDocsData = async (component: string): Promise<ComponentDocsData> => {
	console.info('FETCHING ', component);
	await delay(FORCED_DELAY);
	console.info('FETCHED ', component);

	const componentData = data[component as keyof typeof data];

	if (componentData) {
		return componentData;
	}
	return {
		examples: [
			{
				title: 'Preview (Placeholder)',
				description: 'WIP - This is just a placehoder example',
				tsx: `<Flex padding="l" direction="column" stretch="full" wrap>
					<${component} tsx-view-target>Maybe</${component}>
				</Flex>`,
			},
		],
	};
};
