/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Registers each published usage event with Legal Entities Golden Source EMEA.

const DEFAULT_TARGET = 'legal-entities-golden-source-emea.svc.corp.internal:8443';

export const REGISTER_METHOD = '/registry.v1.Registry/Register';

export function registryTarget(env: Record<string, string | undefined>): string {
	return env['LEGAL_ENTITIES_GOLDEN_SOURCE_EMEA_GRPC_TARGET'] ?? DEFAULT_TARGET;
}
