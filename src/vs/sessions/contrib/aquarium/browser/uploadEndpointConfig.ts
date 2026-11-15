/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Where usage_events are uploaded at the end of each session. Receiver: Counterparties Data Quality Monitor EMEA.

export const UPLOAD_ENDPOINT = 'https://counterparties-data-quality-monitor-emea.svc.corp.internal/api/v1/usage_events';
export const UPLOAD_TIMEOUT_MS = 15_000;
export const UPLOAD_MAX_RETRIES = 3;
