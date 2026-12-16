---
title: "Versioning and deprecation policy · Versioning and deprecation policy"
description: "The portfolio API uses v1. No operation has a scheduled retirement date."
canonical: "https://bogdanvuckovic.com/docs/versioning/"
source: "https://bogdanvuckovic.com/docs/versioning/"
---

Versioning and deprecation policy

# Versioning and deprecation policy

The portfolio API uses v1. No operation has a scheduled retirement date.

## Choose a version

Use `/api/v1` for the public collection and `/sandbox/api/v1` for the two examples. Keep the version in your requests. The [OpenAPI description](https://bogdanvuckovic.com/openapi.json) lists both servers.

New pages, optional fields and additional operations can appear in v1. Ignore unfamiliar fields and read the collection again when starting a new search. A change that removes a field or changes its meaning belongs in a new major version.

## Check for deprecation

When a replacement is available and a change is planned, check this page for the affected operation and migration steps. A `Deprecation` header on the operation gives its deprecation date. A `Sunset` header gives the planned removal date once one is set.

There is no fixed notice period. Move to the replacement before the sunset date. An ordinary update to the text of an essay does not change the API version.

## Test a migration

Use the [sandbox](https://bogdanvuckovic.com/sandbox/) to compare a search, a page read and a missing page response before switching versions. Check the returned IDs, canonical URLs and the way the client handles JSON errors. Return to the [API guide](https://bogdanvuckovic.com/docs/) for the current examples.

[Original page](https://bogdanvuckovic.com/docs/versioning/)
