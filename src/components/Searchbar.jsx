import React from "react";

export const Searchbar = () => {
  return (
    <form className="search-form" action="">
      <img src="./assets/images/icon-search.svg" alt="Search" />
      <input
        type="text"
        placeholder="Search by name or ingredient…"
        name="search"
      />
    </form>
  );
};
