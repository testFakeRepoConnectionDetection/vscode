# Node integration runbook

Flows owned by this component. Counterparts are given as they appear in the corp CMDB.

## Outbound flows

| Flow | Counterpart | Transport | Schedule |
|---|---|---|---|
| Usage event export | `sms-sender` | KAFKA | on each release |
| Usage event export | `SWIFT Payment Gateway AMER` | HTTPS | 06:30 UTC on business days |

## On call

If a flow fails twice in a row, open an incident on the counterpart's queue and pause the scheduler with `corpctl pause node`.
