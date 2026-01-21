"use client";
import React, { useState } from "react";
import { isUserInitialized, userInit } from "../databases/userData";
import { useRouter } from "../../node_modules/next/navigation";
import { join } from "node:path";

function ChatBot() {
  const router = useRouter();

  async function submit(formData) {
    const name = formData.get("Name");
    const date = formData.get("Date");
    const weight = formData.get("Weight");
    const height = formData.get("Height");
    const gender = formData.get("Gender");
    const joinDate = new Date().toISOString().split("T")[0];

    // console.log(name, date, weight, height, gender);

    if (name && date && weight && height && gender) {
      await userInit({
        name: name,
        birthday: date,
        weight: weight,
        height: height,
        gender: gender,
        joinDate: joinDate,
      });

      if (await isUserInitialized()) router.replace("/");
    }
  }

  return (
    <div className="h-full w-full flex flex-col pb-3 pt-3">
      <PageHeader />

      <h1 className="text-2xl font-bold mt-5">Welcome to Athlytic</h1>
      <p className=" text-unselected mt-2">
        Tell us a bit about yourself to personalize your training plan and
        nutritional goals.
      </p>

      <form className="flex flex-col mt-5 gap-5 grow" action={submit}>
        <InputField name="Name" type="text" placeholder="Enter your name">
          <p className="font-bold">What's your name?</p>
        </InputField>

        <div className="flex flex-col gap-2">
          <label htmlFor="Date" className="font-bold">
            Date of Birth
          </label>

          <input
            className="border border-main-200 bg-main-100 py-3 px-3 rounded-lg outline-none w-full"
            type="date"
            name="Date"
            id="Date"
            defaultValue="2018-07-22"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <InputField name="Weight" type="number" placeholder="70">
            <div className="flex flex-row justify-between items-center">
              <p className="font-bold">Weight</p>
              <p className="font-bold text-selected text-sm">kg</p>
            </div>
          </InputField>

          <InputField name="Height" type="Number" placeholder="175">
            <div className="flex flex-row justify-between items-center">
              <p className="font-bold">Height</p>
              <p className="font-bold text-selected text-sm">cm</p>
            </div>
          </InputField>
        </div>

        <GenderSection />

        <button
          type="submit"
          className="bg-selected font-bold text-black px-4 py-3 rounded-lg mt-auto"
        >
          Get Started
        </button>
      </form>
    </div>
  );
}

function PageHeader() {
  return (
    <div className="flex justify-center items-center">
      <p className="font-bold">Profile Setup</p>
    </div>
  );
}

function InputField({ name, type, placeholder, children, value }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name}>{children}</label>
      <input
        className="border border-main-200 bg-main-100 py-3 px-4 rounded-lg outline-none"
        type={type}
        name={name}
        id={name}
        placeholder={placeholder}
        value={value}
      />
    </div>
  );
}

function GenderSection() {
  const [gender, setGender] = useState("male");
  return (
    <div>
      <p className="font-bold mb-2">Gender</p>
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => setGender("male")}
          type="button"
          className={`${
            gender == "male" ? "bg-selected text-black" : "bg-main-100"
          } border-main-200 border px-4 py-3 font-bold rounded-lg `}
        >
          Male
        </button>

        <button
          onClick={() => setGender("female")}
          type="button"
          className={`${
            gender == "female" ? "bg-selected text-black" : "bg-main-100"
          } border-main-200 border px-4 py-3 font-bold rounded-lg `}
        >
          Female
        </button>
        <input
          type="text"
          name="Gender"
          id="Gender"
          className="hidden"
          value={gender}
          onChange={(e) => setGender(e.target.value)}
        />
      </div>
    </div>
  );
}

export default ChatBot;
