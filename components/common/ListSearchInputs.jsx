"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { buildSearchPath } from "@/utils/searchDestination";

// Search form: category, county, a city of that county and free text. Every
// field is optional; buildSearchPath picks the page that shows the result.
const ListSearchInputs = ({
  className = "",
  judete = [],
  categorii = [],
  localitati: allLocalitati = [],
  landingRoutes = [],
}) => {
  const router = useRouter();
  const [countySlug, setCountySlug] = useState("");
  const [citySlug, setCitySlug] = useState("");
  const [categorySlug, setCategorySlug] = useState("");
  const [searchKey, setSearchKey] = useState("");

  const localitati = countySlug
    ? allLocalitati.filter((city) => city.countySlug === countySlug)
    : [];

  const handleCountyChange = (e) => {
    setCountySlug(e.target.value);
    setCitySlug("");
  };

  const submitHandler = (e) => {
    e.preventDefault();
    router.push(
      buildSearchPath({
        countySlug,
        citySlug,
        categorySlug,
        searchKey,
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
          <div className="search_option_two_suplimentar">
            <div className="candidate_revew_select">
              <select
                aria-label="Alege categorie"
                className="selectpicker w100 form-select show-tick"
                onChange={(e) => setCategorySlug(e.target.value)}
                value={categorySlug}
              >
                <option value="">Alege categorie</option>
                {categorii.map((categorie) => (
                  <option key={categorie.slug} value={categorie.slug}>
                    {categorie.siteName}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </li>
        {/* End li */}
        <li className="list-inline-item">
          <div className="search_option_two">
            <div className="candidate_revew_select">
              <select
                aria-label="Alege judet"
                className="selectpicker w100 form-select show-tick"
                onChange={handleCountyChange}
                value={countySlug}
              >
                <option value="">Judete</option>
                {judete.map((judet) => (
                  <option key={judet.slug} value={judet.slug}>
                    {judet.siteName}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </li>
        {/* End li */}
        <li className="list-inline-item">
          <div className="search_option_two">
            <div className="candidate_revew_select">
              <select
                aria-label="Alege localitate"
                className="selectpicker w100 form-select show-tick"
                onChange={(e) => setCitySlug(e.target.value)}
                value={citySlug}
                disabled={!countySlug}
              >
                <option value="">
                  {countySlug ? "Localitati" : "Alege intai judetul"}
                </option>
                {localitati.map((location) => (
                  <option key={location.slug} value={location.slug}>
                    {location.siteName}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </li>
        {/* End li */}
        <li className="list-inline-item">
          <div className="form-group">
            <input
              type="text"
              name="q"
              className="form-control"
              placeholder="Nume firma..."
              aria-label="Nume firma"
              value={searchKey}
              onChange={(e) => setSearchKey(e.target.value)}
            />
          </div>
        </li>
        {/* End li */}

        <li className="list-inline-item">
          <div className="search_option_button">
            <button type="submit" className="bgc-accent btn btn-thm ">
              Cauta
            </button>
          </div>
        </li>
        {/* End li */}
      </ul>
    </form>
  );
};

export default ListSearchInputs;
