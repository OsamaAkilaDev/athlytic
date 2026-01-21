"use client";
import React from "react";
import {
  ArrowLeft01Icon,
  InformationCircleIcon,
  Navigation03Icon,
} from "hugeicons-react";
import { useRouter } from "next/navigation";

function ChatBot() {
  return (
    <div className="h-full w-full flex flex-col pb-3 pt-3">
      <PageHeader />

      <div className="w-full h-px bg-main-200 mt-4"></div>

      <div className="flex-1 w-full overflow-scroll my-4 flex flex-col gap-4">
        {messages.map((message, index) => (
          <MessageBubble
            message={message.message}
            isUser={message.isUser}
            key={index}
          />
        ))}
      </div>

      <MessageComposer />
    </div>
  );
}

function PageHeader() {
  const router = useRouter();

  return (
    <div className="flex justify-between items-center">
      <div className="w-full flex gap-4">
        <button
          className=""
          onClick={() => {
            router.back();
          }}
        >
          <ArrowLeft01Icon />
        </button>
        <p className="font-bold">AI Coach</p>
      </div>

      <InformationCircleIcon />
    </div>
  );
}

function MessageBubble({ message, isUser }) {
  return (
    <div
      className={`px-4.5 py-3.5 rounded-xl w-fit ${
        isUser
          ? "bg-unselected rounded-tr-xs self-end"
          : "bg-main-200 rounded-tl-xs"
      }`}
    >
      <p>{message}</p>
    </div>
  );
}

function MessageComposer() {
  return (
    <div className="w-full h-13 flex items-center bubble gap-2 p-3">
      <input
        type="text"
        name=""
        id=""
        placeholder="Ask for health advice"
        className="h-full grow outline-none"
      />

      <button className="text-[#797979]">
        <Navigation03Icon />
      </button>
    </div>
  );
}

const messages = [
  {
    message: "Hi! I want to start working out but I don’t know where to begin.",
    isUser: true,
  },
  {
    message:
      "That’s a great decision! 💪 Can you tell me your goal—weight loss, muscle gain, or general fitness?",
    isUser: false,
  },

  { message: "Mostly weight loss and getting healthier.", isUser: true },
  {
    message:
      "Perfect. For weight loss, we’ll focus on light cardio, strength training, and a balanced diet. How many days a week can you work out?",
    isUser: false,
  },

  { message: "About 3 to 4 days a week.", isUser: true },
  {
    message:
      "That’s ideal. I recommend 30–45 minute workouts combining cardio and full-body strength exercises.",
    isUser: false,
  },

  { message: "What should I eat to lose weight?", isUser: true },
  {
    message:
      "Aim for whole foods 🥗: lean protein (chicken, fish, eggs), complex carbs (oats, rice), healthy fats, and plenty of vegetables. Try to avoid sugary drinks and processed foods.",
    isUser: false,
  },

  { message: "How many calories should I eat per day?", isUser: true },
  {
    message:
      "For most people, a slight calorie deficit works best. I can calculate a personalized target if you share your age, height, weight, and activity level.",
    isUser: false,
  },

  { message: "Is it okay to eat carbs at night?", isUser: true },
  {
    message:
      "Yes 👍 Carbs aren’t bad at night—portion size matters more than timing. Just keep meals balanced and avoid overeating.",
    isUser: false,
  },

  { message: "How long until I see results?", isUser: true },
  {
    message:
      "With consistency, most users notice changes in energy and strength within 2 weeks, and visible results in 4–6 weeks.",
    isUser: false,
  },
];

export default ChatBot;
