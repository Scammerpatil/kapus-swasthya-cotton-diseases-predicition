import { IconSend } from "@tabler/icons-react";
import { useAuth } from "../../context/User";
import { useEffect, useState } from "react";
import axios from "axios";
import Markdown from "react-markdown";
import Layout from "./Layout";

interface Message {
  role: "user" | "bot";
  content: string;
}

const ChatBotComponent = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  useEffect(() => {
    axios.get(`${import.meta.env.VITE_SERVER_URL}/api/chat-bot`).then((res) => {
      setMessages([{ role: "bot", content: res.data.reply }]);
    });
  }, []);
  const sendMessage = async (e: any) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);

    try {
      setInput("");
      setIsLoading(true);
      const res = await axios.post(
        `${import.meta.env.VITE_SERVER_URL}/api/chat-bot/chat`,
        {
          msg: input,
          history: messages,
        }
      );
      setIsLoading(false);
      const botMessage: Message = { role: "bot", content: res.data.reply };

      setMessages((prev) => [...prev, botMessage]);
      setInput("");
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  return (
    <>
      <h1 className="font-bold text-3xl text-center uppercase w-full bg-base-200/60 py-6">
        ⭐ Our Chatbot ⭐
      </h1>
      <div className="h-[calc(100vh-15rem)] overflow-y-auto p-4 overflow-hidden mx-10 border border-primary rounded-2xl">
        {messages.map((msg, index) => (
          <div
            className={`chat ${
              msg.role === "user" ? "chat-end" : "chat-start"
            }`}
            key={index}
          >
            <div className="chat-image avatar">
              <div className="w-12 rounded-full">
                {msg.role === "bot" ? (
                  <img alt="BOT" src="/bot.png" className="object-cover" />
                ) : (
                  <img
                    alt="Tailwind CSS chat bubble component"
                    src={user?.profileImage}
                  />
                )}
              </div>
            </div>
            <div className="chat-bubble">
              <Markdown>{msg.content}</Markdown>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="chat chat-start">
            <div className="chat-image avatar">
              <div className="w-10 rounded-full">
                <img
                  src="/bot.png"
                  alt="BOT"
                  className="h-10 w-10 object-cover"
                />
              </div>
            </div>
            <div className="chat-bubble">
              <span className="loading loading-dots loading-md"></span>
            </div>
          </div>
        )}
      </div>

      <form
        className="flex items-center justify-center mt-4"
        onSubmit={sendMessage}
      >
        <div className="join w-full px-10">
          <textarea
            rows={1}
            className="textarea textarea-primary w-full join-item h-10"
            placeholder="Ask me about crop..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          ></textarea>
          <button
            className="btn btn-primary p-3 join-item h-10"
            onClick={sendMessage}
            type="submit"
          >
            <IconSend size={24} />
          </button>
        </div>
      </form>
    </>
  );
};

export default function Chatbot() {
  return (
    <Layout>
      <ChatBotComponent />
    </Layout>
  );
}
