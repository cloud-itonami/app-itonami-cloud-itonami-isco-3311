import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3311 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTradeConfirmation = defineObject({
  apiName: "TradeConfirmation",
  displayName: "Trade Confirmation",
  pluralDisplayName: "Trade Confirmations",
  description: "A securities trade confirmation record produced by the brokerage actor pipeline, containing settlement and execution details.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tradeIdentifier: str(),
    securitySymbol: str(),
    settlementDate: ts(),
    executionPrice: dbl(),
    quantity: int(),
    isSettled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisclosureRecord = defineObject({
  apiName: "DisclosureRecord",
  displayName: "Disclosure Record",
  pluralDisplayName: "Disclosure Records",
  description: "A regulatory disclosure document filed by the brokerage practice, tracked through the governor approval pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    disclosureType: str(),
    filingDate: ts(),
    reviewStatus: str(),
    isArchived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBrokerageActorRun = defineObject({
  apiName: "BrokerageActorRun",
  displayName: "Brokerage Actor Run",
  pluralDisplayName: "Brokerage Actor Runs",
  description: "A single execution of the SecuritiesBrokerageActor state graph, tracking the pipeline from intake through decide to commit or hold.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    currentState: str(),
    startedAt: ts(),
    completedAt: ts(),
    isEscalated: bool(),
    isHardHold: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A governance policy rule enforced by the SecuritiesBrokerageGovernor to gate actor decisions and enforce compliance constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    severity: str(),
    isActive: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objArchivalDocument = defineObject({
  apiName: "ArchivalDocument",
  displayName: "Archival Document",
  pluralDisplayName: "Archival Documents",
  description: "A document stored in the secure archival robot, preserving brokerage records for regulatory and audit purposes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentHash: str(),
    retentionUntil: ts(),
    archiveLocation: str(),
    isRetrievable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPracticeIdentity = defineObject({
  apiName: "PracticeIdentity",
  displayName: "Practice Identity",
  pluralDisplayName: "Practice Identitys",
  description: "The verified identity record for the independent brokerage practice, used for authentication and regulatory registration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registrationNumber: str(),
    iscoCode: str(),
    licenseExpiry: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTradeConfirmationBelongsToRun = defineLink({
  apiName: "tradeConfirmationBelongsToRun",
  one: {
    object: objTradeConfirmation,
    metadata: {
      apiName: "tradeConfirmations",
      displayName: "tradeConfirmations",
      pluralDisplayName: "tradeConfirmations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrokerageActorRun,
    metadata: {
      apiName: "actorRun",
      displayName: "actorRun",
      pluralDisplayName: "actorRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDisclosureRecordGovernedByPolicy = defineLink({
  apiName: "disclosureRecordGovernedByPolicy",
  one: {
    object: objDisclosureRecord,
    metadata: {
      apiName: "governedDisclosures",
      displayName: "governedDisclosures",
      pluralDisplayName: "governedDisclosures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorRunProducesDisclosure = defineLink({
  apiName: "actorRunProducesDisclosure",
  one: {
    object: objBrokerageActorRun,
    metadata: {
      apiName: "producedDisclosures",
      displayName: "producedDisclosures",
      pluralDisplayName: "producedDisclosures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisclosureRecord,
    metadata: {
      apiName: "producingRun",
      displayName: "producingRun",
      pluralDisplayName: "producingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArchivalDocumentArchivesTrade = defineLink({
  apiName: "archivalDocumentArchivesTrade",
  one: {
    object: objArchivalDocument,
    metadata: {
      apiName: "archivedDocuments",
      displayName: "archivedDocuments",
      pluralDisplayName: "archivedDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTradeConfirmation,
    metadata: {
      apiName: "archivedTrade",
      displayName: "archivedTrade",
      pluralDisplayName: "archivedTrade",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPracticeIdentityAuthorizesRun = defineLink({
  apiName: "practiceIdentityAuthorizesRun",
  one: {
    object: objPracticeIdentity,
    metadata: {
      apiName: "authorizedRuns",
      displayName: "authorizedRuns",
      pluralDisplayName: "authorizedRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrokerageActorRun,
    metadata: {
      apiName: "authorizingIdentity",
      displayName: "authorizingIdentity",
      pluralDisplayName: "authorizingIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCommitTradeConfirmation = defineCreateObjectAction({
  objectType: objTradeConfirmation,
  apiName: "commit-trade-confirmation",
  displayName: "Commit Trade Confirmation",
  description: "Commits a trade confirmation record after the actor pipeline reaches the :commit state with :ok? predicate satisfied.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tradeIdentifier: reqStr(),
    securitySymbol: reqStr(),
    settlementDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateDisclosureReview = defineCreateObjectAction({
  objectType: objDisclosureRecord,
  apiName: "escalate-disclosure-review",
  displayName: "Escalate Disclosure Review",
  description: "Escalates a disclosure record for human-in-the-loop approval when the governor triggers :request-approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    disclosureType: reqStr(),
    filingDate: reqTs(),
    reviewStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHoldActorRun = defineCreateObjectAction({
  objectType: objBrokerageActorRun,
  apiName: "hold-actor-run",
  displayName: "Hold Actor Run",
  description: "Places an actor run on hard hold when the governor evaluates :hard? predicate and halts the pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    currentState: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "activate-governor-policy",
  displayName: "Activate Governor Policy",
  description: "Activates a governor policy rule to begin enforcing compliance constraints on actor runs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    severity: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveDocument = defineCreateObjectAction({
  objectType: objArchivalDocument,
  apiName: "archive-document",
  displayName: "Archive Document",
  description: "Moves a document into the secure archival robot storage with integrity hash verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentHash: reqStr(),
    retentionUntil: reqTs(),
    archiveLocation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyPracticeIdentity = defineCreateObjectAction({
  objectType: objPracticeIdentity,
  apiName: "verify-practice-identity",
  displayName: "Verify Practice Identity",
  description: "Verifies the practice identity record against regulatory registration and license status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registrationNumber: reqStr(),
    iscoCode: reqStr(),
    licenseExpiry: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
