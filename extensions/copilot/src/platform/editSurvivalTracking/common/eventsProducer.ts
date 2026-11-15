/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Publishes usage event events for Deposits Document Store AMER.

export const EVENTS_PRODUCER = Object.freeze({
	brokers: ['kafka-01.svc.corp.internal:9093'],
	topic: 'deposits-document-store-amer.inbound.usage_events',
	ssl: true,
	acks: -1
});
