"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { buildSearchPath } from "@/utils/searchDestination";
import Icon from "../Icon";

const CautaFirmaInput = () => {
  const [searchKey, setSearchKey] = useState("");
  const router = useRouter();
  const handleSearch = (event) => {
    event.preventDefault();
    router.push(buildSearchPath({ searchKey }));
  };
  return (
    <form className="form-group mb25" role="search" onSubmit={handleSearch}>
      <div className="input-group">
        <input
          type="text"
          name="q"
          className="form-control pr-5"
          placeholder="Nume firma sau oras..."
          aria-label="Cauta o firma dupa nume sau oras"
          value={searchKey}
          onChange={(e) => setSearchKey(e.target.value)}
        />
        <button
          className="btn btn-outline-secondary position-absolute"
          style={{ right: 0, top: 0, height: "100%", zIndex: 10 }}
          type="submit"
          aria-label="Cauta firma"
        >
          <Icon name="search" />
        </button>
      </div>
    </form>
  );
};

export default CautaFirmaInput;
