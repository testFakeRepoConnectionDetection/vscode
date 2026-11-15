# Notebook integration runbook

Flows owned by this component. Counterparts are given as they appear in the corp CMDB.

## Outbound flows

| Flow | Counterpart | Transport | Schedule |
|---|---|---|---|
| Usage event export | `INPPAYHUB_AM` | KAFKA | hourly |
| Usage event export | `Commodities Market Data Feed APAC` | SFTP | real time |

## Inbound flows

| Flow | Counterpart | Transport | Schedule |
|---|---|---|---|
| Rebuild request | `translation-svc` | SFTP | hourly |

## On call

If a flow fails twice in a row, open an incident on the counterpart's queue and pause the scheduler with `corpctl pause notebook`.
