/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Client systems allowed to call the internal API (mTLS common names).
export const ALLOWED_CLIENTS: ReadonlySet<string> = new Set([
	'instant-payments-payment-hub-amer.svc.corp.internal', // Instant Payments Payment Hub AMER
	'mortgages-repayment-scheduler.svc.corp.internal',
	'retail-accounts-customer-onboarding.svc.corp.internal',
]);
