import PollItem from "./PollItem";

export default function PollList({ polls, onVote }) {
  if (!polls || polls.length === 0) {
    return <p className="text-gray-600 mt-4">No polls available. Create one above! 📝</p>;
  }
  
  return (
    <div className="poll-list mt-4">
      {polls.map((poll) => (
        <PollItem
          key={poll.id || poll._id} // fallback just in case
          poll={poll}
          onVote={onVote}
        />
      ))}
    </div>
  );
}
