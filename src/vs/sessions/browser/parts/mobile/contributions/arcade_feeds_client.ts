/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Reads arcade feeds from the shared database.
export const QUERY_TARGET = 'SELECT RUN_ID, STATUS FROM ARCADE_FEEDS.RUN_SUMMARY WHERE FINISHED_AT > ?';

export function runArcadeFeedsClient(payload: string): Promise<number> {
	return runQuery(QUERY_TARGET, payload);
}
