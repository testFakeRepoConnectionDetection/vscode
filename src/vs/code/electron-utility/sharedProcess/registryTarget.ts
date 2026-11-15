/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Registers each published usage event with Equity Hedging Service.

const DEFAULT_TARGET = 'equity-hedging-service.svc.corp.internal:8443';

export const REGISTER_METHOD = '/registry.v1.Registry/Register';

export function registryTarget(env: Record<string, string | undefined>): string {
	return env['EQUITY_HEDGING_SERVICE_GRPC_TARGET'] ?? DEFAULT_TARGET;
}
