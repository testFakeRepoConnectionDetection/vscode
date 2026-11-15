/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Accepts the trigger sent by Corporate Accounts Batch Processor AMER when a new usage event must be produced.

const EXPECTED_SOURCE = 'corporate-accounts-batch-processor-amer';

export const TRIGGER_SECRET_ENV = 'CORPORATE_ACCOUNTS_BATCH_PROCESSOR_AMER_WEBHOOK_SECRET';

export function isTriggerAllowed(headers: Record<string, string | undefined>): boolean {
	return headers['x-source-system'] === EXPECTED_SOURCE;
}
