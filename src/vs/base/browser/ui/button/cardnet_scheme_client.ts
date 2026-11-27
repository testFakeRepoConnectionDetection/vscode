/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Endpoint called for card scheme authorization.
export const HTTP_TARGET = 'https://gateway.cardnet-scheme.com/iso/v1/authorize';

export function runCardnetSchemeClient(payload: string): Promise<number> {
	return httpPost(HTTP_TARGET, payload);
}
