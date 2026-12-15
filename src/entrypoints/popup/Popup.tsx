import { workAddress } from "@/utils/storage";

import "./style.css";

type SaveStatus =
	| { kind: "idle" }
	| { kind: "saving" }
	| { kind: "saved" }
	| { kind: "error"; message: string };

const SAVED_MESSAGE_MS = 2500;

const Popup = () => {
	const [address, { mutate }] = createResource(workAddress.getValue);
	const [status, setStatus] = createSignal<SaveStatus>({ kind: "idle" });
	let resetTimer: ReturnType<typeof setTimeout> | undefined;
	onCleanup(() => clearTimeout(resetTimer));

	// Safari's extension popover ignores alert(), so all feedback is rendered inline.
	const saveAddress = async (e: SubmitEvent) => {
		e.preventDefault();
		clearTimeout(resetTimer);

		const value = address.latest?.trim() ?? "";
		if (!value) {
			setStatus({ kind: "error", message: "Enter an address before saving." });
			return;
		}

		setStatus({ kind: "saving" });
		try {
			await workAddress.setValue(value);
			mutate(value);
			setStatus({ kind: "saved" });
			resetTimer = setTimeout(() => setStatus({ kind: "idle" }), SAVED_MESSAGE_MS);
		} catch (err) {
			console.error("Failed to save work address", err);
			setStatus({ kind: "error", message: "Couldn't save your address. Please try again." });
		}
	};

	const onInput = (value: string) => {
		mutate(value);
		if (status().kind !== "saving") setStatus({ kind: "idle" });
	};

	const buttonLabel = () => {
		const kind = status().kind;
		if (kind === "saving") return "Saving…";
		if (kind === "saved") return "Saved";
		return "Save";
	};

	const statusMessage = () => {
		const s = status();
		if (s.kind === "error") return s.message;
		return "";
	};

	return (
		<form
			class="flex flex-col items-center justify-center h-full w-max-content pb-4"
			onSubmit={saveAddress}
		>
			<fieldset class="fieldset w-max-content m-4 mb-2 border-base-300">
				<legend class="fieldset-legend">Work Location</legend>
				<input
					type="text"
					class="input"
					classList={{ "input-error": status().kind === "error" }}
					placeholder="Enter your work address"
					value={address() ?? ""}
					readOnly={status().kind === "saving"}
					onInput={(e) => onInput(e.currentTarget.value)}
					aria-describedby="save-status"
				/>
				<p class="label">You can enter anything you can search in Google Maps.</p>
			</fieldset>
			<button
				type="submit"
				class="btn min-w-32"
				classList={{
					"btn-primary": status().kind !== "saved",
					"btn-success": status().kind === "saved",
				}}
				disabled={status().kind === "saving"}
			>
				<Show when={status().kind === "saving"}>
					<span class="loading loading-spinner loading-sm" aria-hidden="true" />
				</Show>
				<Show when={status().kind === "saved"}>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						class="size-4"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
						stroke-width="3"
						aria-hidden="true"
					>
						<path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
					</svg>
				</Show>
				{buttonLabel()}
			</button>
			<output
				id="save-status"
				aria-live="polite"
				class="text-sm mt-2 min-h-5 max-w-72 text-center"
				classList={{
					"text-error": status().kind === "error",
				}}
			>
				{statusMessage()}
				<Show when={status().kind === "saved"}>
					<span class="sr-only">Work address saved.</span>
				</Show>
			</output>
		</form>
	);
};

export default Popup;
