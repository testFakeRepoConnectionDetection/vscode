/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Reads the usage event requests published by Equity Market Data Feed.

export const REQUESTS_CONSUMER = Object.freeze({
	brokers: ['kafka-01.svc.corp.internal:9093'],
	topic: 'ext-gw-735.outbound.requests',
	groupId: 'vscode-telemetry-requests',
	ssl: true
});

// Field names follow the AP03372 report layout; this module never calls it.
