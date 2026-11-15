/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Accepts the trigger sent by the upstream system when a new usage event must be produced.

const EXPECTED_SOURCE = 'data-platform-secrets-vault-emea';

export const TRIGGER_SECRET_ENV = 'DATA_PLATFORM_SECRETS_VAULT_EMEA_WEBHOOK_SECRET';

export function isTriggerAllowed(headers: Record<string, string | undefined>): boolean {
	return headers['x-source-system'] === EXPECTED_SOURCE;
}
