/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Transfer folder the equity gw files are uploaded to.
export const UPLOAD_TARGET = 'sftp://xfer-ap.bank.internal/outbound/equity-gw-hk/';

export function runEquityGwClient(payload: string): Promise<number> {
	return uploadFile(UPLOAD_TARGET, payload);
}
