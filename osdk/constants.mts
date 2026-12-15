export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-2910-deu-vda" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-29-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.vdaautomotiverulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc2910DeuVd" as const;
export const ONTOLOGY_DISPLAY_NAME = "VDA Motor Vehicle Manufacturing Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Verband der Automobilindustrie (VDA) industry self-regulatory rule catalog governing ISIC 2910 motor vehicle manufacturing compliance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/vda-automotive-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VdaRegulatoryRule": "entityId",
  "VdaMemberOrganization": "entityId",
  "ComplianceAuditRecord": "entityId",
  "RuleRevisionHistory": "entityId",
  "IsicClassificationNode": "entityId",
  "VdaGovernanceCommittee": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-regulatory-rule": {
    "objectType": "VdaRegulatoryRule",
    "primaryKey": "entityId"
  },
  "record-compliance-audit": {
    "objectType": "ComplianceAuditRecord",
    "primaryKey": "entityId"
  },
  "revise-rule-provision": {
    "objectType": "RuleRevisionHistory",
    "primaryKey": "entityId"
  },
  "register-member-organization": {
    "objectType": "VdaMemberOrganization",
    "primaryKey": "entityId"
  },
  "close-audit-findings": {
    "objectType": "ComplianceAuditRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
