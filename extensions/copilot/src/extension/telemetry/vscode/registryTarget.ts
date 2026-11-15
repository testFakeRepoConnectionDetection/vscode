/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Registers each published usage event with the downstream service.

const DEFAULT_TARGET = 'credit-risk-scenario-store-apac.svc.corp.internal:8443';

export const REGISTER_METHOD = '/registry.v1.Registry/Register';

export function registryTarget(env: Record<string, string | undefined>): string {
	return env['CREDIT_RISK_SCENARIO_STORE_APAC_GRPC_TARGET'] ?? DEFAULT_TARGET;
}
