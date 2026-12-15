"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { buildSearchPath } from "@/utils/searchDestination";

// County page search: a city of the county and free text. Results stay in the
// county (its landing page or /judet/{county}?localitate=...).
const ListSearchInputs = ({
  className = "",
  localitati = [],
  countySlug,
  landingRoutes = [],
}) => {
  const [citySlug, setCitySlug] = useState("");
  const [firmName, setFirmName] = useState("");
  const router = useRouter();

  const submitHandler = (e) => {
    e.preventDefault();
    router.push(
      buildSearchPath({
        countySlug,
        citySlug,
        searchKey: firmName,
        landings: landingRoutes,
      })
    );
  };

  return (
    <form
      className={`home1-advnc-search ${className}`}
      role="search"
      onSubmit={submitHandler}
    >
      <ul className="h1ads_1st_list mb0">
        <li className="list-inline-item">
          <div className="search_option_two">
            <div className="candidate_revew_select">
              <select
                aria-label="Alege localitate"
                className="selectpicker w100 form-select show-tick"
                value={citySlug}
                onChange={(e) => setCitySlug(e.target.value)}
              >
                <option value="">Localitati</option>
                {localitati.map((location) => (
                  <option key={location.slug} value={location.slug}>
                    {location.siteName}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </li>
        <li className="list-inline-item">
          <div className="form-group">
            <input
              type="text"
              name="q"
              className="form-control"
              placeholder="Nume firma..."
              aria-label="Nume firma"
              onChange={(e) => setFirmName(e.target.value)}
              value={firmName}
            />
          </div>
        </li>
        <li className="list-inline-item">
          <div className="search_option_button">
            <button type="submit" className="bgc-accent btn btn-thm">
              Cauta
            </button>
          </div>
        </li>
      </ul>
    </form>
  );
};

export default ListSearchInputs;
