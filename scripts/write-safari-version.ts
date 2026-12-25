// Writes package.json's version where the Xcode project reads it, so the app and extension always match.
import { writeFileSync } from "node:fs";

import packageJson from "../package.json" with { type: "json" };

writeFileSync(
	new URL("../.output/safari-version.xcconfig", import.meta.url),
	`MARKETING_VERSION = ${packageJson.version}\n`,
);
