/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Publishes usage event events for Settlement Holdings Service EMEA.

export const EVENTS_PRODUCER = Object.freeze({
	brokers: ['kafka-01.svc.corp.internal:9093'],
	topic: 'settlement-holdings-service-emea.inbound.usage_events',
	ssl: true,
	acks: -1
});
