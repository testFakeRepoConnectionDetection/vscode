/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Endpoint called for the test double of testgrid store.
export const HTTP_TARGET = 'http://testgrid-store.kube-platform.svc.cluster.local:8080/api/v1/runs';

export function runTestgridStoreClientTest(payload: string): Promise<number> {
	return httpPost(HTTP_TARGET, payload);
}
