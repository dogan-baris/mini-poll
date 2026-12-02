import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { getPoll } from "@/lib/store";
import { voteAction } from "@/app/actions";

export default async function VotePage({ params }: PageProps<"/poll/[id]">) {
  const { id } = await params;
  const poll = getPoll(id);
  if (!poll) notFound();

  const voterId = (await cookies()).get("voterId")?.value;
  const alreadyVoted = voterId !== undefined && poll.voters.has(voterId);

  return (
    <>
      <h1>{poll.question}</h1>

      {alreadyVoted ? (
        <p>
          Du hast bei dieser Abstimmung bereits abgestimmt.{" "}
          <a href={`/poll/${id}/results`}>Zu den Ergebnissen</a>
        </p>
      ) : (
        <form action={voteAction}>
          <input type="hidden" name="pollId" value={id} />
          {poll.options.map((option, i) => (
            <label key={i} style={{ display: "block" }}>
              <input type="radio" name="option" value={i} required /> {option}
            </label>
          ))}
          <button type="submit">Abstimmen</button>
        </form>
      )}
    </>
  );
}
