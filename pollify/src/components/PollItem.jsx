export default function PollItem({ poll, onVote }) {
  if (!poll || !poll.options) return null;

  const totalVotes = poll.options.reduce((sum, opt) => sum + opt.votes, 0);

  return (
    <div className="poll border rounded-lg p-4 mb-4 shadow">
      <h3 className="text-xl font-semibold mb-3">{poll.question}</h3>

      {poll.options.map((opt, i) => {
        const percentage = totalVotes === 0 ? 0 : Math.round((opt.votes / totalVotes) * 100);

        return (
          <div key={i} className="option mb-3 flex items-center gap-2">
            <button
              className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
              onClick={() => poll.id && onVote(poll.id, i)} // ensure poll.id exists
            >
              {opt.text}
            </button>

            <div className="bar-wrapper w-full bg-gray-200 rounded h-4 flex-1">
              <div
                className="bar bg-green-500 h-4 rounded transition-all duration-300"
                style={{ width: `${percentage}%` }}
              />
            </div>

            <small className="ml-2 text-gray-700">
              {percentage}% ({opt.votes})
            </small>
          </div>
        );
      })}

      <p className="total mt-3 font-medium">Total votes: {totalVotes}</p>
    </div>
  );
}
