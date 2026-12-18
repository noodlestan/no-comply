import { Display, Flex } from '@no-comply/standard-ui';
import type { JSX, ParentComponent } from 'solid-js';

import { EmptyPage, PageContentsLayout } from '../../../../templates';

type Props = {
	title: JSX.Element;
};

export const AppScreenLayout: ParentComponent<Props> = props => {
	return (
		<EmptyPage>
			<PageContentsLayout gap="2xl">
				<Flex gap="m">
					<Display level={2}>{props.title}</Display>
				</Flex>
				<Flex gap="2xl">{props.children}</Flex>
			</PageContentsLayout>
		</EmptyPage>
	);
};
