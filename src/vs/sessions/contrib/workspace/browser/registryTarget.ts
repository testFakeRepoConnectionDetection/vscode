/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Registers each published usage event with the downstream service.

const DEFAULT_TARGET = 'trade-surveillance-transaction-monitor-emea.svc.corp.internal:8443';

export const REGISTER_METHOD = '/registry.v1.Registry/Register';

export function registryTarget(env: Record<string, string | undefined>): string {
	return env['TRADE_SURVEILLANCE_TRANSACTION_MONITOR_EMEA_GRPC_TARGET'] ?? DEFAULT_TARGET;
}
