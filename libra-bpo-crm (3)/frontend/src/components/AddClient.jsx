import React, { useState } from "react";

const AddClient = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) {
      alert("Please fill in all fields.");
      return;
    }
    alert(`Client added:\nName: ${name}\nEmail: ${email}`);
    setName("");
    setEmail("");
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Add Client</h2>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 max-w-md border p-4 rounded"
      >
        <input
          type="text"
          placeholder="Client Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="email"
          placeholder="Client Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 rounded"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Client
        </button>
      </form>
    </div>
  );
};

export default AddClient;