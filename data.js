const modules = [
  {
    "week": 1,
    "title": "Windows Server & Identity",
    "project": "Enterprise Active Directory",
    "skills": "AD DS, DNS, DHCP, GPO, PowerShell",
    "tasks": [
      "Deploy server and client",
      "Configure AD DS and DNS",
      "Configure isolated DHCP",
      "Create OUs and groups",
      "Apply GPOs and join client",
      "Write bulk provisioning script",
      "Document recovery"
    ],
    "test": "Provision a user and workstation independently",
    "url": "https://learn.microsoft.com/en-us/windows-server/",
    "repo": "",
    "evidence": ""
  },
  {
    "week": 2,
    "title": "Linux Administration",
    "project": "Hardened Debian and Rocky servers",
    "skills": "systemd, SSH, storage, firewalls",
    "tasks": [
      "Create VM templates",
      "Configure SSH keys and sudo",
      "Configure firewall and updates",
      "Deploy Nginx",
      "Configure storage and log rotation",
      "Write health check script",
      "Test backup and restore"
    ],
    "test": "Rebuild a server from your documentation",
    "url": "https://debian-handbook.info/",
    "repo": "",
    "evidence": ""
  },
  {
    "week": 3,
    "title": "Ansible",
    "project": "Automated server configuration",
    "skills": "Inventories, roles, templates, Vault",
    "tasks": [
      "Create control node",
      "Build inventory",
      "Create common role",
      "Create hardening role",
      "Deploy Nginx role",
      "Protect secrets",
      "Verify idempotency"
    ],
    "test": "Configure a fresh VM and verify second run",
    "url": "https://docs.ansible.com/",
    "repo": "",
    "evidence": ""
  },
  {
    "week": 4,
    "title": "Terraform & Proxmox",
    "project": "Infrastructure as code",
    "skills": "Providers, state, modules, cloud-init",
    "tasks": [
      "Create restricted API token",
      "Select provider",
      "Prepare cloud-init template",
      "Write VM module",
      "Provision disposable VMs",
      "Connect Ansible",
      "Destroy and recreate lab"
    ],
    "test": "Rebuild disposable infrastructure from Git",
    "url": "https://developer.hashicorp.com/terraform/tutorials",
    "repo": "",
    "evidence": ""
  },
  {
    "week": 5,
    "title": "Vulnerability Management",
    "project": "Greenbone scanning lab",
    "skills": "CVSS, KEV, EPSS, authenticated scanning",
    "tasks": [
      "Deploy Greenbone",
      "Sync feeds",
      "Create authorized targets",
      "Configure authenticated scan",
      "Run baseline scan",
      "Remediate and rescan",
      "Export report"
    ],
    "test": "Validate remediation on an authorized target",
    "url": "https://greenbone.github.io/docs/latest/",
    "repo": "",
    "evidence": ""
  },
  {
    "week": 6,
    "title": "Security Automation",
    "project": "Vulnerability lifecycle platform",
    "skills": "Python, PostgreSQL, normalization, SLA",
    "tasks": [
      "Create adapter interface",
      "Import Greenbone reports",
      "Design database schema",
      "Deduplicate findings",
      "Track lifecycle states",
      "Implement risk and SLA reports",
      "Test incomplete scans and synthetic data"
    ],
    "test": "Import scans without falsely closing findings",
    "url": "https://www.postgresql.org/docs/",
    "repo": "",
    "evidence": ""
  },
  {
    "week": 7,
    "title": "Detection Engineering",
    "project": "Wazuh SIEM lab",
    "skills": "Sysmon, auditd, ATT&CK",
    "tasks": [
      "Deploy Wazuh",
      "Connect Windows and Linux agents",
      "Configure telemetry",
      "Detect failed logins",
      "Detect privilege changes",
      "Build three additional detections",
      "Write incident report"
    ],
    "test": "Trace authorized test event to alert",
    "url": "https://documentation.wazuh.com/",
    "repo": "",
    "evidence": ""
  },
  {
    "week": 8,
    "title": "Observability & Recovery",
    "project": "Infrastructure monitoring",
    "skills": "Prometheus, Grafana, alerting, RPO/RTO",
    "tasks": [
      "Deploy monitoring stack",
      "Install exporters",
      "Build dashboards",
      "Configure health checks",
      "Create alerts",
      "Simulate outage",
      "Recover and document timing"
    ],
    "test": "Recover a service using your runbook",
    "url": "https://prometheus.io/docs/",
    "repo": "",
    "evidence": ""
  },
  {
    "week": 9,
    "title": "AWS Foundations",
    "project": "Secure cloud workload",
    "skills": "IAM, VPC, EC2, S3, billing",
    "tasks": [
      "Enable MFA",
      "Configure budget alerts and review costs",
      "Create VPC and subnets",
      "Restrict security groups",
      "Deploy small workload",
      "Create private encrypted bucket",
      "Remove resources and verify billing"
    ],
    "test": "Explain network flow and IAM permissions",
    "url": "https://skillbuilder.aws/",
    "repo": "",
    "evidence": ""
  },
  {
    "week": 10,
    "title": "Cloud Security & Terraform",
    "project": "Reproducible AWS baseline",
    "skills": "Terraform, IAM, encryption, CloudTrail",
    "tasks": [
      "Convert AWS lab to Terraform",
      "Create modules",
      "Configure least privilege",
      "Configure encryption and logging",
      "Review GuardDuty and Security Hub costs",
      "Scan IaC",
      "Destroy and verify resources"
    ],
    "test": "Deploy and tear down using Terraform",
    "url": "https://developer.hashicorp.com/terraform/tutorials/aws-get-started",
    "repo": "",
    "evidence": ""
  },
  {
    "week": 11,
    "title": "CI/CD",
    "project": "Engineering validation pipeline",
    "skills": "GitHub Actions, testing, linting, scanning",
    "tasks": [
      "Add Python tests",
      "Add formatting checks",
      "Validate Terraform",
      "Lint Ansible",
      "Add secret scanning",
      "Add dependency and IaC scanning",
      "Document failed pipeline"
    ],
    "test": "Demonstrate detection of a harmless test failure",
    "url": "https://docs.github.com/en/actions",
    "repo": "",
    "evidence": ""
  },
  {
    "week": 12,
    "title": "Capstone",
    "project": "Integrated engineering platform",
    "skills": "Architecture, recovery, technical communication",
    "tasks": [
      "Integrate Terraform and Ansible",
      "Deploy scanner and monitoring",
      "Connect reporting",
      "Perform clean rebuild",
      "Simulate and recover failure",
      "Publish sanitized evidence",
      "Prepare interview stories"
    ],
    "test": "Explain, rebuild and troubleshoot independently",
    "url": "https://pve.proxmox.com/pve-docs/",
    "repo": "",
    "evidence": ""
  }
];
const profile = {name:"Daniel Arpide", github:"https://github.com/itstoxsec"};
