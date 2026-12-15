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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-2910-deu-vda under ADR-2608130100 and ADR-0093.",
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

export const objVdaRegulatoryRule = defineObject({
  apiName: "VdaRegulatoryRule",
  displayName: "VDA Regulatory Rule",
  pluralDisplayName: "VDA Regulatory Rules",
  description: "A self-regulatory rule published by VDA governing motor vehicle manufacturing practices under ISIC 2910.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleTitle: str(),
    ruleBody: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isMandatory: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVdaMemberOrganization = defineObject({
  apiName: "VdaMemberOrganization",
  displayName: "VDA Member Organization",
  pluralDisplayName: "VDA Member Organizations",
  description: "An automotive industry organization that is a member of VDA and subject to its self-regulatory rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orgName: str(),
    membershipTier: str(),
    joinedDate: ts(),
    annualRevenue: dbl(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceAuditRecord = defineObject({
  apiName: "ComplianceAuditRecord",
  displayName: "Compliance Audit Record",
  pluralDisplayName: "Compliance Audit Records",
  description: "An audit record documenting a member organization's compliance status against VDA rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditDate: ts(),
    auditScope: str(),
    findingsCount: int(),
    severityScore: dbl(),
    isClosed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRuleRevisionHistory = defineObject({
  apiName: "RuleRevisionHistory",
  displayName: "Rule Revision History",
  pluralDisplayName: "Rule Revision Historys",
  description: "A historical record of changes applied to a VDA regulatory rule over time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    revisionNumber: int(),
    revisionDate: ts(),
    changeSummary: str(),
    authorCommittee: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIsicClassificationNode = defineObject({
  apiName: "IsicClassificationNode",
  displayName: "ISIC Classification Node",
  pluralDisplayName: "ISIC Classification Nodes",
  description: "A node in the ISIC (International Standard Industrial Classification) taxonomy relevant to VDA governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isicCode: str(),
    isicDescription: str(),
    parentCode: str(),
    linkedRuleCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVdaGovernanceCommittee = defineObject({
  apiName: "VdaGovernanceCommittee",
  displayName: "VDA Governance Committee",
  pluralDisplayName: "VDA Governance Committees",
  description: "A committee within VDA responsible for developing, reviewing, and publishing regulatory rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    committeeName: str(),
    committeeScope: str(),
    foundedDate: ts(),
    memberCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRuleGovernsOrganization = defineLink({
  apiName: "ruleGovernsOrganization",
  one: {
    object: objVdaRegulatoryRule,
    metadata: {
      apiName: "governedOrganizations",
      displayName: "governedOrganizations",
      pluralDisplayName: "governedOrganizations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVdaMemberOrganization,
    metadata: {
      apiName: "governingRules",
      displayName: "governingRules",
      pluralDisplayName: "governingRules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrganizationSubjectToAudit = defineLink({
  apiName: "organizationSubjectToAudit",
  one: {
    object: objVdaMemberOrganization,
    metadata: {
      apiName: "auditRecords",
      displayName: "auditRecords",
      pluralDisplayName: "auditRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceAuditRecord,
    metadata: {
      apiName: "auditedOrganization",
      displayName: "auditedOrganization",
      pluralDisplayName: "auditedOrganization",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRuleHasRevision = defineLink({
  apiName: "ruleHasRevision",
  one: {
    object: objVdaRegulatoryRule,
    metadata: {
      apiName: "revisionRecords",
      displayName: "revisionRecords",
      pluralDisplayName: "revisionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRuleRevisionHistory,
    metadata: {
      apiName: "parentRule",
      displayName: "parentRule",
      pluralDisplayName: "parentRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClassificationContainsRule = defineLink({
  apiName: "classificationContainsRule",
  one: {
    object: objIsicClassificationNode,
    metadata: {
      apiName: "containedRules",
      displayName: "containedRules",
      pluralDisplayName: "containedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVdaRegulatoryRule,
    metadata: {
      apiName: "classificationNode",
      displayName: "classificationNode",
      pluralDisplayName: "classificationNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCommitteeOverseesRule = defineLink({
  apiName: "committeeOverseesRule",
  one: {
    object: objVdaGovernanceCommittee,
    metadata: {
      apiName: "overseenRules",
      displayName: "overseenRules",
      pluralDisplayName: "overseenRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVdaRegulatoryRule,
    metadata: {
      apiName: "overseeingCommittee",
      displayName: "overseeingCommittee",
      pluralDisplayName: "overseeingCommittee",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishRegulatoryRule = defineCreateObjectAction({
  objectType: objVdaRegulatoryRule,
  apiName: "publish-regulatory-rule",
  displayName: "Publish Regulatory Rule",
  description: "Publishes a new VDA regulatory rule and sets its effective date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleBody: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordComplianceAudit = defineCreateObjectAction({
  objectType: objComplianceAuditRecord,
  apiName: "record-compliance-audit",
  displayName: "Record Compliance Audit",
  description: "Creates a new compliance audit record for a member organization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditDate: reqTs(),
    auditScope: reqStr(),
    findingsCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReviseRuleProvision = defineCreateObjectAction({
  objectType: objRuleRevisionHistory,
  apiName: "revise-rule-provision",
  displayName: "Revise Rule Provision",
  description: "Appends a new revision entry to a rule's revision history.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    revisionNumber: reqInt(),
    revisionDate: reqTs(),
    changeSummary: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMemberOrganization = defineCreateObjectAction({
  objectType: objVdaMemberOrganization,
  apiName: "register-member-organization",
  displayName: "Register Member Organization",
  description: "Registers a new automotive industry organization as a VDA member.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orgName: reqStr(),
    membershipTier: reqStr(),
    joinedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseAuditFindings = defineCreateObjectAction({
  objectType: objComplianceAuditRecord,
  apiName: "close-audit-findings",
  displayName: "Close Audit Findings",
  description: "Marks all open findings in an audit record as remediated and closes the audit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditDate: reqTs(),
    auditScope: reqStr(),
    findingsCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
