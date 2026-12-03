/**
 * SPDX-FileCopyrightText: (c) 2026 Liferay, Inc. https://liferay.com
 * SPDX-License-Identifier: LGPL-2.1-or-later OR LicenseRef-Liferay-DXP-EULA-2.0.0-2023-06
 */

import '@testing-library/jest-dom';
import {fireEvent, render, screen} from '@testing-library/react';
import React from 'react';

import AIAssistantChatBody from '../../../src/main/resources/META-INF/resources/js/AIAssistantChat/AIAssistantChatBody';
import {AIChat} from '../../../src/main/resources/META-INF/resources/js/AIAssistantChat/useAIChat';

function renderBody(chatProps: Partial<AIChat> = {}) {
	const chat = {
		isGenerating: false,
		isRestoring: false,
		lastMessageRef: {current: null},
		message: 'question',
		messages: [],
		messagesContainerRef: {current: null},
		replyInProgressMessage: null,
		scrollToBottom: jest.fn(),
		sendMessage: jest.fn(),
		setMessage: jest.fn(),
		...chatProps,
	} as unknown as AIChat;

	const {container} = render(
		<AIAssistantChatBody chat={chat} showGreeting={false} />
	);

	return {chat, form: container.querySelector('form') as HTMLFormElement};
}

describe('AIAssistantChatBody', () => {
	beforeEach(() => {
		Liferay.FeatureFlags['LPD-114111'] = true;
	});

	afterEach(() => {
		Liferay.FeatureFlags['LPD-114111'] = false;
	});

	it('sends the message with the submit button', () => {
		const {chat, form} = renderBody();

		expect(screen.getByRole('button', {name: 'submit'})).toBeEnabled();

		fireEvent.submit(form);

		expect(chat.sendMessage).toHaveBeenCalledWith('question');
	});

	it('disables the submit button for an empty message', () => {
		renderBody({message: ' '});

		expect(screen.getByRole('button', {name: 'submit'})).toBeDisabled();
	});

	it('keeps the default submit button and Enter as before when the feature flag is disabled', () => {
		Liferay.FeatureFlags['LPD-114111'] = false;

		const {chat, form} = renderBody({isRestoring: true});

		expect(screen.getByRole('button', {name: 'submit'})).toBeEnabled();

		fireEvent.submit(form);

		expect(chat.sendMessage).toHaveBeenCalledWith('question');
	});
});
