import { createPollAction } from "./actions";

export default async function Home({ searchParams }: PageProps<"/">) {
  const { created, error } = await searchParams;

  return (
    <>
      <h1>Neue Abstimmung</h1>

      {typeof created === "string" && (
        <p>
          Abstimmung angelegt! Link zum Teilen:{" "}
          <a href={`/poll/${created}`}>/poll/{created}</a>
          <br />
          <a href={`/poll/${created}/results`}>Zu den Ergebnissen</a>
        </p>
      )}

      {error && (
        <p className="error">
          Bitte eine Frage und 2 bis 5 nicht leere Antworten eingeben.
        </p>
      )}

      <form action={createPollAction}>
        <label>
          Frage
          <input type="text" name="question" required />
        </label>
        {[1, 2, 3, 4, 5].map((n) => (
          <label key={n}>
            Antwort {n}
            <input type="text" name="option" />
          </label>
        ))}
        <button type="submit">Abstimmung anlegen</button>
      </form>
    </>
  );
}
