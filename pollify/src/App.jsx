import { useEffect, useState } from "react";
import axios from "axios";
import CreatePoll from "./components/CreatePoll";
import PollList from "./components/PollList";

export default function App() {
  const [polls, setPolls] = useState([]);

  const fetchPolls = async () => {
    const res = await axios.get("http://localhost:3000/api/polls");
    setPolls(res.data);
  };

  useEffect(() => {
    fetchPolls();
  }, []);

  const addPoll = async (poll) => {
    const res = await axios.post("http://localhost:3000/api/polls", poll);
    setPolls([...polls, res.data]);
  };

  const votePoll = async (pollId, optionIndex) => {
    const res = await axios.post(
      `http://localhost:3000/api/polls/${pollId}/vote`,
      { optionIndex }
    );
    setPolls(
      polls.map((p) => (p._id === pollId ? res.data : p))
    );
  };

  return (
    <div className="container mx-auto p-5">
      <h1 className="text-2xl font-bold mb-5">📊 Pollify</h1>
      <CreatePoll onAdd={addPoll} />
      <PollList polls={polls} onVote={votePoll} />
    </div>
  );
}
