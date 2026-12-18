import type { Component } from 'solid-js';

import { SignupForm } from '../../forms';
import { AppScreenLayout } from '../AppScreenLayout';

type Props = {
	onComplete: () => void;
};

export const SignupScreen: Component<Props> = props => {
	return (
		<AppScreenLayout title="Signup">
			<SignupForm onComplete={props.onComplete} />
		</AppScreenLayout>
	);
};
