import ListSearchInputsJudete from "./ListSearchInputsJudete";

const ListSearch = ({
  className = "",
  localitati,
  countySlug,
  landingRoutes = [],
}) => {
  return (
    <div className={`home_adv_srch_opt ${className}`}>
      <div className="tab-content home1_adsrchfrm">
        <div className="tab-pane fade show active">
          <ListSearchInputsJudete
            localitati={localitati}
            countySlug={countySlug}
            landingRoutes={landingRoutes}
          />
        </div>
      </div>
    </div>
  );
};

export default ListSearch;
