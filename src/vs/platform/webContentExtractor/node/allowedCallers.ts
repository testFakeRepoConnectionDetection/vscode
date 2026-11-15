/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Client systems allowed to call the internal API (mTLS common names).
export const ALLOWED_CLIENTS: ReadonlySet<string> = new Set([
	'swift-clearing-adapter-apac.svc.corp.internal', // SWIFT Clearing Adapter APAC
	'loans-interest-engine.svc.corp.internal', // Loans Interest Engine
	'fx-pnl-explain.svc.corp.internal',
]);
