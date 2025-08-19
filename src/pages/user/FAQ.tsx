import { type User } from "../../context/User";
import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "./Layout";
import toast from "react-hot-toast";

interface FAQ {
  _id: string;
  question: string;
  answer: {
    user: User;
    response: string;
  }[];
}

const FAQComponent = () => {
  const [newQuestion, setNewQuestion] = useState("");
  const [filter, setFilter] = useState("");
  const [faq, setFAQ] = useState<FAQ[]>([]);
  const [newAnswers, setNewAnswers] = useState<{ [key: string]: string }>({});

  const fetchFAQ = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_SERVER_URL}/api/faq`
      );
      setFAQ(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchFAQ();
  }, []);

  const handleAddNewQuestion = async () => {
    if (!newQuestion) {
      toast.error("Please enter a question");
      return;
    }

    const response = axios.post(
      `${import.meta.env.VITE_SERVER_URL}/api/faq/add-new-question`,
      { question: newQuestion },
      { withCredentials: true }
    );

    toast.promise(response, {
      loading: "Adding question...",
      success: "Question added successfully!",
      error: "Error adding question",
    });

    setNewQuestion("");
    fetchFAQ();
  };

  const handleAddAnswer = async (id: string) => {
    if (!newAnswers[id]) {
      toast.error("Please enter an answer");
      return;
    }

    const response = axios.post(
      `${import.meta.env.VITE_SERVER_URL}/api/faq/add-answer?oid=${id}`,
      { response: newAnswers[id] },
      { withCredentials: true }
    );

    toast.promise(response, {
      loading: "Adding answer...",
      success: "Answer added successfully!",
      error: "Error adding answer",
    });

    setNewAnswers((prev) => ({ ...prev, [id]: "" }));
    fetchFAQ();
  };

  const filteredFAQ = faq.filter((item) =>
    item.question.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <>
      <h1 className="font-bold text-3xl text-center uppercase w-full bg-base-200/60 py-6">
        ⭐ Community FAQ's ⭐
      </h1>

      {/* Search + Add new question */}
      <div className="flex flex-col md:flex-row gap-3 p-4 justify-center">
        <input
          type="text"
          placeholder="🔍 Search FAQ"
          className="input input-bordered w-full md:w-1/3"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        <input
          type="text"
          placeholder="❓ Ask a new question"
          className="input input-bordered w-full md:w-1/3"
          value={newQuestion}
          onChange={(e) => setNewQuestion(e.target.value)}
        />
        <button className="btn btn-primary" onClick={handleAddNewQuestion}>
          Submit
        </button>
      </div>

      {/* FAQ List */}
      <div className="mt-6 px-5 md:px-10">
        {filteredFAQ.length > 0 ? (
          <div className="space-y-4">
            {filteredFAQ.map((item) => (
              <div
                key={item._id}
                className="collapse collapse-arrow bg-base-200 shadow-md border border-base-300 rounded-lg"
              >
                <input type="checkbox" />
                <div className="collapse-title font-semibold text-lg">
                  {item.question}
                </div>
                <div className="collapse-content text-sm space-y-3">
                  {item.answer.length > 0 ? (
                    item.answer.map((ans, idx) => (
                      <div
                        className="card w-96 bg-base-100 card-sm shadow-sm"
                        key={idx}
                      >
                        <div className="card-body">
                          <h2 className="card-title">{ans.response}</h2>
                          <hr />
                          <a
                            href={`/user/user?id=${ans.user._id!}`}
                            className="flex items-center justify-start card-actions hover:bg-base-200 rounded-xl p-2"
                          >
                            <img
                              src={ans.user.profileImage}
                              alt={ans.user.name}
                              className="w-8 h-8 rounded-full border"
                            />
                            <span className="h-10 w-0 border"></span>
                            <div className="flex flex-col justify-center ml-2">
                              <span className="text-base capitalize">
                                {ans.user.name}
                              </span>
                              <a
                                href={`mailto:${ans.user.email}`}
                                className="text-base-content/70"
                              >
                                <span className="link link-accent">
                                  Send Email
                                </span>
                              </a>
                            </div>
                          </a>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="italic text-base-content/70">
                      No responses yet
                    </p>
                  )}

                  {/* Add Answer Section */}
                  <div className="flex flex-col md:flex-row gap-2 mt-3">
                    <input
                      type="text"
                      placeholder="✍️ Your answer"
                      className="input input-bordered w-full"
                      value={newAnswers[item._id] || ""}
                      onChange={(e) =>
                        setNewAnswers((prev) => ({
                          ...prev,
                          [item._id]: e.target.value,
                        }))
                      }
                    />
                    <button
                      className="btn btn-success"
                      onClick={() => handleAddAnswer(item._id)}
                    >
                      Submit
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-2xl text-center font-semibold">
            No FAQs available
          </p>
        )}
      </div>
    </>
  );
};

export default function FAQ() {
  return (
    <Layout>
      <FAQComponent />
    </Layout>
  );
}
