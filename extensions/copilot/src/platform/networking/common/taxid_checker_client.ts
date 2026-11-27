/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Endpoint called for tax identifier validation SaaS.
export const HTTP_TARGET = 'https://api.taxid-checker.io/v3/validate';

export function runTaxidCheckerClient(payload: string): Promise<number> {
	return httpPost(HTTP_TARGET, payload);
}
