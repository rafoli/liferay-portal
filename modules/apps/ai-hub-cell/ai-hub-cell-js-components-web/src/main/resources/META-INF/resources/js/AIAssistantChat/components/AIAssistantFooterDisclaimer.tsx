/**
 * SPDX-FileCopyrightText: (c) 2026 Liferay, Inc. https://liferay.com
 * SPDX-License-Identifier: LGPL-2.1-or-later OR LicenseRef-Liferay-DXP-EULA-2.0.0-2023-06
 */

import React from 'react';

interface AIAssistantFooterDisclaimerProps {
	chatsWillBeSaved?: boolean;
}

export default function AIAssistantFooterDisclaimer({
	chatsWillBeSaved = false,
}: AIAssistantFooterDisclaimerProps) {
	return (
		<div className="ai-assistant-chat__footer-disclaimer">
			<span className="ai-assistant-chat__footer-disclaimer-text">
				{chatsWillBeSaved
					? Liferay.Language.get(
							'chats-are-saved-please-do-not-enter-personal-information'
						)
					: Liferay.Language.get(
							'ai-generated-responses-may-be-inaccurate'
						)}
			</span>
		</div>
	);
}
