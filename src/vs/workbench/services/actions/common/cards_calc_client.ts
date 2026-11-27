/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// MQ queue the cards calc requests are sent to.
export const PUT_TARGET = 'CARDS_CALC.EU.IN';

export function runCardsCalcClient(payload: string): Promise<number> {
	return mqPut(PUT_TARGET, payload);
}
