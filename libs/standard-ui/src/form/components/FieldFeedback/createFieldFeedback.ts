import { createExposable, exposeAPI } from '@no-comply/solid-contexts';
import { computedProps, createClassList } from '@no-comply/solid-primitives';

import styles from './FieldFeedback.module.scss';
import { $FIELD_FEEDBACK } from './constants';
import type { FieldFeedbackAPI, FieldFeedbackProps } from './types';

export const createFieldFeedback = (props: FieldFeedbackProps): FieldFeedbackAPI => {
	const [, expose] = createExposable($FIELD_FEEDBACK, props);

	const classList = createClassList(styles, () => ['FieldFeedback']);

	const $root = computedProps({
		classList,
	});

	return exposeAPI(expose, '$root', {
		$root,
	});
};
