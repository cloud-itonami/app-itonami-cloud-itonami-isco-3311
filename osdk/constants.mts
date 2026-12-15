export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3311" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-331-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.securitiesbrokeragepractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3311" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Securities Brokerage Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent securities brokerage practice governed by a governor-gated actor pipeline that manages trade confirmations, disclosures, and archival records under ISCO-08 3311." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/securities-brokerage-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TradeConfirmation": "entityId",
  "DisclosureRecord": "entityId",
  "BrokerageActorRun": "entityId",
  "GovernorPolicy": "entityId",
  "ArchivalDocument": "entityId",
  "PracticeIdentity": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "commit-trade-confirmation": {
    "objectType": "TradeConfirmation",
    "primaryKey": "entityId"
  },
  "escalate-disclosure-review": {
    "objectType": "DisclosureRecord",
    "primaryKey": "entityId"
  },
  "hold-actor-run": {
    "objectType": "BrokerageActorRun",
    "primaryKey": "entityId"
  },
  "activate-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  },
  "archive-document": {
    "objectType": "ArchivalDocument",
    "primaryKey": "entityId"
  },
  "verify-practice-identity": {
    "objectType": "PracticeIdentity",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
