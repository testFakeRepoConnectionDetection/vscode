/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Exports usage event summaries to Corporate Actions Event Processor AMER.

const DEFAULT_ENDPOINT = 'https://corporate-actions-event-processor-amer.svc.corp.internal/api/v2/usage_events';
const TIMEOUT_MS = 10_000;

export async function exportSummary(body: unknown, env: Record<string, string | undefined>): Promise<number> {
	const endpoint = env['CORPORATE_ACTIONS_EVENT_PROCESSOR_AMER_URL'] ?? DEFAULT_ENDPOINT;
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
	try {
		const response = await fetch(endpoint, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(body),
			signal: controller.signal
		});
		return response.status;
	} finally {
		clearTimeout(timer);
	}
}
