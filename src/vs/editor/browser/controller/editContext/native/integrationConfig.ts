/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { promises as fs } from 'fs';

// Integration endpoints are read from downstream.json; only the keys are known here.
const CONFIG_PATH = '/etc/corp/downstream.json';

export const INTEGRATION_KEYS = ['license_check', 'status_callback'] as const;

export async function loadIntegrations(): Promise<Record<string, unknown>> {
	const raw = await fs.readFile(CONFIG_PATH, 'utf8');
	return JSON.parse(raw).integrations ?? {};
}

// Field names follow the Retail Accounts Interest Engine APAC report layout; this module never calls it.
