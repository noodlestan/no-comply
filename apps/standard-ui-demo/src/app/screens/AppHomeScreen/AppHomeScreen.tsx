import { type ParentComponent, Show, createSignal } from 'solid-js';

import { SidebarNav } from '../../navigation';
import { ScreenTemplateWithSidebar } from '../../templates';

import { APP_SIDEBAR_ITEMS } from './constants';
import { HomeScreen, SignupScreen } from './pages';

export const AppHomeScreen: ParentComponent = () => {
	const [isSignedIn, setIsSignedIn] = createSignal(false);

	const handleSignupComplete = () => {
		setIsSignedIn(true);
	};

	const handleQuit = () => {
		setIsSignedIn(false);
	};

	return (
		<ScreenTemplateWithSidebar id="app" sidebar={<SidebarNav items={APP_SIDEBAR_ITEMS} />}>
			<Show when={isSignedIn()} fallback={<SignupScreen onComplete={handleSignupComplete} />}>
				<HomeScreen onQuit={handleQuit} />
			</Show>
		</ScreenTemplateWithSidebar>
	);
};
