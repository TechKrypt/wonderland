/**
 * ─────────────────────────────────────────────────────────────
 *  FORM SERVICE — Google Sheets via Google Apps Script
 *
 *  All forms on the site post through this single service. The
 *  destination is a configurable Apps Script Web App URL (see
 *  src/constants/site.ts → FORM_ENDPOINTS).
 *
 *  FUTURE BACKEND: to move to Supabase or a Node.js API later,
 *  only this file changes — components call submitForm() and
 *  never know where the data goes.
 * ─────────────────────────────────────────────────────────────
 */
import type { SubmissionResult } from "@/types";

export async function submitForm(
  endpoint: string,
  payload: Record<string, unknown>,
): Promise<SubmissionResult> {
  // Guard: endpoint not configured yet
  if (endpoint.includes("PASTE_")) {
    console.warn("[formService] Endpoint not configured:", endpoint);
    return {
      ok: false,
      message:
        "This form is not connected yet. Please configure the Google Apps Script endpoint (see README).",
    };
  }

  try {
    /**
     * Apps Script Web Apps don't return CORS headers for JSON posts,
     * so we send as text/plain with mode "no-cors". The response is
     * opaque; a resolved fetch means the request reached Google.
     */
    await fetch(endpoint, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ...payload, submittedAt: new Date().toISOString() }),
    });

    return { ok: true, message: "Thank you! Your submission has been received." };
  } catch (error) {
    console.error("[formService] Submission failed:", error);
    return {
      ok: false,
      message: "Something went wrong sending your submission. Please try again.",
    };
  }
}
