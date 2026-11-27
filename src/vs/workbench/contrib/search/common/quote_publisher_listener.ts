/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Kafka topic this job subscribes to for quote publisher.
export const SUBSCRIBE_TARGET = 'ap.quote.publisher.updates';

export function runQuotePublisherListener(payload: string): Promise<number> {
	return subscribeTopic(SUBSCRIBE_TARGET, payload);
}
