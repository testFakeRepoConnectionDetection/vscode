/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Accepts the trigger sent by General Ledger Consolidation EMEA when a new usage event must be produced.

const EXPECTED_SOURCE = 'general-ledger-consolidation-emea';

export const TRIGGER_SECRET_ENV = 'GENERAL_LEDGER_CONSOLIDATION_EMEA_WEBHOOK_SECRET';

export function isTriggerAllowed(headers: Record<string, string | undefined>): boolean {
	return headers['x-source-system'] === EXPECTED_SOURCE;
}
