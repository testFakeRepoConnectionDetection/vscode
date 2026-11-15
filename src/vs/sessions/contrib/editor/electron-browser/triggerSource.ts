/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Accepts the trigger sent by Commodities Booking Service APAC when a new usage event must be produced.

const EXPECTED_SOURCE = 'commodities-booking-service-apac';

export const TRIGGER_SECRET_ENV = 'COMMODITIES_BOOKING_SERVICE_APAC_WEBHOOK_SECRET';

export function isTriggerAllowed(headers: Record<string, string | undefined>): boolean {
	return headers['x-source-system'] === EXPECTED_SOURCE;
}
