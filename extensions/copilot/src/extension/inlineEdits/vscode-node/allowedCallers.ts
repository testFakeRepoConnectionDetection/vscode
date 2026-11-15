/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Client systems allowed to call the internal API (mTLS common names).
export const ALLOWED_CLIENTS: ReadonlySet<string> = new Set([
	'accounting-accruals-engine.svc.corp.internal',
	'counterparties-golden-source-apac.svc.corp.internal',
	'cost-allocation-consolidation-emea.svc.corp.internal', // Cost Allocation Consolidation EMEA
]);
