"use server";

import { redirect } from "next/navigation";
import { createPoll } from "@/lib/store";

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
