/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Publishes usage event events for the downstream service.

export const EVENTS_PRODUCER = Object.freeze({
	brokers: ['kafka-01.svc.corp.internal:9093'],
	topic: 'corporate-accounts-interest-engine.inbound.usage_events',
	ssl: true,
	acks: -1
});
