# Security

[Ελληνικά](SECURITY.md) | **English**

This project is not yet a production release. Report suspected security issues privately to the repository owner using GitHub private vulnerability reporting if enabled. Do not include personal data, credentials or unredacted invoices.

Use `greek-dev-kit/registries` and `greek-dev-kit/mydata` only on trusted Node.js servers. Store credentials in a secret manager or environment variables. Never embed credentials in browser bundles.

For myDATA, default to the AADE test environment and require explicit application-level authorization for live financial submissions. Do not retry failed writes without reconciliation.
