import { notFound } from "next/navigation";
import { getPoll } from "@/lib/store";

export default async function ResultsPage({
  params,
}: PageProps<"/poll/[id]/results">) {
  const { id } = await params;
  const poll = getPoll(id);
  if (!poll) notFound();

  const total = poll.votes.reduce((sum, v) => sum + v, 0);

  return (
    <>
      <h1>{poll.question}</h1>
      <p>Stimmen insgesamt: {total}</p>

      {poll.options.map((option, i) => {
        const votes = poll.votes[i];
        const percent = total > 0 ? Math.round((votes / total) * 100) : 0;
        return (
          <div key={i}>
            <p>
              {option}: {votes} Stimme(n), {percent} %
            </p>
            <div className="bar">
              <div style={{ width: `${percent}%` }} />
            </div>
          </div>
        );
      })}

      <p>
        <small>Für aktuelle Zahlen die Seite neu laden.</small>
      </p>
      <p>
        <a href={`/poll/${id}`}>Zur Abstimmung</a> · <a href="/">Neue Abstimmung</a>
      </p>
    </>
  );
}
