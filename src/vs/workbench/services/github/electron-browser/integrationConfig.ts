/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { promises as fs } from 'fs';

// Integration endpoints are read from integrations.json; only the keys are known here.
const CONFIG_PATH = '/etc/corp/integrations.json';

export const INTEGRATION_KEYS = ['status_callback', 'quota_check'] as const;

export async function loadIntegrations(): Promise<Record<string, unknown>> {
	const raw = await fs.readFile(CONFIG_PATH, 'utf8');
	return JSON.parse(raw).integrations ?? {};
}
