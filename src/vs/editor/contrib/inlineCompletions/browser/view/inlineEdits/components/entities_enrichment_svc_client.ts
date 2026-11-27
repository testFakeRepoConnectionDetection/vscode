/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Endpoint called for entities enrichment svc.
export const HTTP_TARGET = 'https://entities-enrichment-svc.emea.bank.internal/api/v2/svc';

export function runEntitiesEnrichmentSvcClient(payload: string): Promise<number> {
	return httpPost(HTTP_TARGET, payload);
}
