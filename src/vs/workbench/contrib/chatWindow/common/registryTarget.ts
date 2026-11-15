/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Registers each published usage event with Deposits Batch Processor AMER.

const DEFAULT_TARGET = 'deposits-batch-processor-amer.svc.corp.internal:8443';

export const REGISTER_METHOD = '/registry.v1.Registry/Register';

export function registryTarget(env: Record<string, string | undefined>): string {
	return env['DEPOSITS_BATCH_PROCESSOR_AMER_GRPC_TARGET'] ?? DEFAULT_TARGET;
}
