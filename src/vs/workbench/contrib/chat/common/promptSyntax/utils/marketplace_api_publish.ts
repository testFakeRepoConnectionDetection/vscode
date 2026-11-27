/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Kafka topic the marketplace api are published to.
export const PUBLISH_TARGET = 'devtools.marketplace-api.events.v1';

export function runMarketplaceApiPublish(payload: string): Promise<number> {
	return publishEvent(PUBLISH_TARGET, payload);
}
