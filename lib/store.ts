// In-memory storage for polls. Data is lost when the server restarts.

export type Poll = {
  id: string;
  question: string;
  options: string[];
  votes: number[]; // votes[i] belongs to options[i]
  voters: Set<string>; // voter IDs (from the cookie) that already voted
};

// Keep the Map on globalThis so it survives hot reloads in dev mode.
const g = globalThis as unknown as { polls?: Map<string, Poll> };
const polls = (g.polls ??= new Map<string, Poll>());

export function createPoll(question: string, options: string[]): Poll {
  const poll: Poll = {
    id: crypto.randomUUID(),
    question,
    options,
    votes: options.map(() => 0),
    voters: new Set(),
  };
  polls.set(poll.id, poll);
  return poll;
}

export function getPoll(id: string): Poll | undefined {
  return polls.get(id);
}

export function addVote(
  id: string,
  optionIndex: number,
  voterId: string
): "ok" | "already-voted" | "invalid" {
  const poll = polls.get(id);
  if (!poll) return "invalid";
  if (
    !Number.isInteger(optionIndex) ||
    optionIndex < 0 ||
    optionIndex > poll.options.length - 1
  ) {
    return "invalid";
  }
  if (poll.voters.has(voterId)) return "already-voted";

  poll.votes[optionIndex]++;
  poll.voters.add(voterId);
  return "ok";
}
