"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { addVote, createPoll } from "@/lib/store";

export async function createPollAction(formData: FormData) {
  const question = String(formData.get("question") ?? "").trim();
  const options = formData
    .getAll("option")
    .map((o) => String(o).trim())
    .filter((o) => o !== ""); // ignore empty options

  if (question === "" || options.length < 2 || options.length > 5) {
    redirect("/?error=1");
  }

  const poll = createPoll(question, options);
  redirect(`/?created=${poll.id}`);
}

export async function voteAction(formData: FormData) {
  const pollId = String(formData.get("pollId") ?? "");
  const rawOption = formData.get("option");
  // Number(null) and Number("") would be 0, so treat a missing value as invalid
  const optionIndex = rawOption ? Number(rawOption) : NaN;

  // Read the voter ID from the cookie, or create one on the first vote.
  const cookieStore = await cookies();
  let voterId = cookieStore.get("voterId")?.value;
  if (!voterId) {
    voterId = crypto.randomUUID();
    cookieStore.set("voterId", voterId, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 365, // 1 year
    });
  }

  const result = addVote(pollId, optionIndex, voterId);
  if (result === "invalid") {
    redirect("/");
  }
  // "ok" or "already-voted": show the results either way
  redirect(`/poll/${pollId}/results`);
}
