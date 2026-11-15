/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Reads the usage event requests published by the upstream system.

export const REQUESTS_CONSUMER = Object.freeze({
	brokers: ['kafka-01.svc.corp.internal:9093'],
	topic: 'counterparty-risk-exposure-calculator-emea.outbound.requests',
	groupId: 'vscode-telemetry-requests',
	ssl: true
});
