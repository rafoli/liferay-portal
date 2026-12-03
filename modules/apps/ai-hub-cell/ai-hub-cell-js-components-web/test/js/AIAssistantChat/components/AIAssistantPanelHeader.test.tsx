/**
 * SPDX-FileCopyrightText: (c) 2026 Liferay, Inc. https://liferay.com
 * SPDX-License-Identifier: LGPL-2.1-or-later OR LicenseRef-Liferay-DXP-EULA-2.0.0-2023-06
 */

import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';

import '@testing-library/jest-dom';

import AIAssistantPanelHeader from '../../../../src/main/resources/META-INF/resources/js/AIAssistantChat/components/AIAssistantPanelHeader';

describe('AIAssistantPanelHeader', () => {
	it('starts a new chat from the first header action', async () => {
		const onNewChat = jest.fn();

		render(
			<AIAssistantPanelHeader
				onClose={jest.fn()}
				onNewChat={onNewChat}
				onToggleExpanded={jest.fn()}
			/>
		);

		const [firstButton] = screen.getAllByRole('button');

		expect(firstButton).toHaveAccessibleName('new-chat');

		await userEvent.click(firstButton);

		expect(onNewChat).toHaveBeenCalledTimes(1);
	});

	it('disables the new chat action while the chat is restored', () => {
		render(
			<AIAssistantPanelHeader
				newChatDisabled
				onClose={jest.fn()}
				onNewChat={jest.fn()}
			/>
		);

		expect(screen.getByRole('button', {name: 'new-chat'})).toBeDisabled();
	});

	it('has no new chat action without a handler', () => {
		render(<AIAssistantPanelHeader onClose={jest.fn()} />);

		expect(screen.queryByRole('button', {name: 'new-chat'})).toBeNull();
	});
});
