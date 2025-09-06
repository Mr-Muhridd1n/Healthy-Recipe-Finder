import React from "react";
import { Searchbar } from "../components/Searchbar";
import { SelectButton } from "../components/SelectButton";
import { Navbar } from "../components/Navbar";

export const Home = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        alignItems: "center",
      }}
    >
      <Searchbar />
      <button className="btn">Start exploring</button>
      <SelectButton
        options={[
          { label: "0 minutes", value: 0 },
          { label: "5 minutes", value: 5 },
          { label: "10 minutes", value: 10 },
        ]}
        title="Max Prep Time"
      />
      <SelectButton
        options={[
          { label: "0 minutes", value: 0 },
          { label: "5 minutes", value: 5 },
          { label: "10 minutes", value: 10 },
          { label: "15 minutes", value: 15 },
          { label: "20 minutes", value: 20 },
        ]}
        title="Max Cook Time"
      />
    </div>
  );
};
