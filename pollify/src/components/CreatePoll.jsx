import { useState } from "react";

export default function CreatePoll({ onAdd }) {
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", ""]);

  const handleAddOption = () => setOptions([...options, ""]);

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedOptions = options.filter((opt) => opt.trim() !== "");
    if (!question.trim() || trimmedOptions.length < 2) {
      alert("Enter a question and at least 2 options.");
      return;
    }

    onAdd({ question, options: trimmedOptions });

    // Reset form
    setQuestion("");
    setOptions(["", ""]);
  };

  return (
    <form onSubmit={handleSubmit} className="create-poll">
      <input
        type="text"
        placeholder="Enter your question"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        required
      />

      {options.map((opt, i) => (
        <input
          key={i}
          type="text"
          placeholder={`Option ${i + 1}`}
          value={opt}
          onChange={(e) => handleOptionChange(i, e.target.value)}
          required
        />
      ))}

      <button type="button" onClick={handleAddOption}>
        + Add Option
      </button>

      <button type="submit">Create Poll</button>
    </form>
  );
}
