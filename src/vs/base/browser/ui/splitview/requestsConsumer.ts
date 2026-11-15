/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Reads the usage event requests published by Cash Management Fraud Scoring.

export const REQUESTS_CONSUMER = Object.freeze({
	brokers: ['kafka-01.svc.corp.internal:9093'],
	topic: 'cash-management-fraud-scoring.outbound.requests',
	groupId: 'vscode-telemetry-requests',
	ssl: true
});
