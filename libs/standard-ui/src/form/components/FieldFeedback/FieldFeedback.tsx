import { type ClosedTagProps, combineProps } from '@no-comply/solid-primitives';
import { type ParentComponent, splitProps } from 'solid-js';

import { FIELD_FEEDBACK_PROPS } from './constants';
import { createFieldFeedback } from './createFieldFeedback';
import type { FieldFeedbackProps } from './types';

type Props = ClosedTagProps & FieldFeedbackProps;

export const FieldFeedback: ParentComponent<Props> = props => {
	const [locals, $others] = splitProps(props, [...FIELD_FEEDBACK_PROPS, 'children']);

	const { $root } = createFieldFeedback(locals);
	const $ = combineProps($others, $root);

	return <div {...$}>{locals.children}</div>;
};
