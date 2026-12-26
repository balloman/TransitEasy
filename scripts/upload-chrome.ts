// Uploads a zip to the Chrome Web Store as a draft, without submitting it for review.
// Usage: CHROME_ACCESS_TOKEN=... node scripts/upload-chrome.ts <zip>
// Runs in a job that can access the store, so it must only use Node's built-in modules.
import { readFile } from "node:fs/promises";

type UploadState =
	| "UPLOAD_STATE_UNSPECIFIED"
	| "SUCCEEDED"
	| "IN_PROGRESS"
	| "FAILED"
	| "NOT_FOUND";

const API_URL = "https://chromewebstore.googleapis.com";
const PUBLISHER_ID = "e95fe49e-699e-4f3d-a181-00590a082ce4";
const EXTENSION_ID = "bfdlbppbnchhfkhgjindfmfllflhpima";
const ITEM = `publishers/${PUBLISHER_ID}/items/${EXTENSION_ID}`;

const POLL_INTERVAL_MS = 10_000;
const MAX_POLLS = 30;

const zipPath = process.argv[2];
const accessToken = process.env.CHROME_ACCESS_TOKEN;
if (!zipPath) throw new Error("Pass the path of the zip to upload");
if (!accessToken) throw new Error("CHROME_ACCESS_TOKEN is not set");

const request = async <T>(path: string, init: RequestInit = {}): Promise<T> => {
	const response = await fetch(`${API_URL}/${path}`, {
		...init,
		headers: { ...init.headers, Authorization: `Bearer ${accessToken}` },
		signal: AbortSignal.timeout(120_000),
	});
	const body = await response.text();
	console.log(body);
	if (!response.ok) throw new Error(`Chrome Web Store returned ${response.status}`);
	return JSON.parse(body) as T;
};

let { uploadState: state } = await request<{ uploadState?: UploadState }>(
	`upload/v2/${ITEM}:upload`,
	{
		method: "POST",
		headers: { "Content-Type": "application/zip" },
		body: await readFile(zipPath),
	},
);

for (let poll = 0; state === "IN_PROGRESS" && poll < MAX_POLLS; poll++) {
	await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL_MS));
	const status = await request<{ lastAsyncUploadState?: UploadState }>(`v2/${ITEM}:fetchStatus`);
	state = status.lastAsyncUploadState;
}

if (state !== "SUCCEEDED") throw new Error(`Upload did not succeed: ${state}`);
console.log("Uploaded as a draft");
