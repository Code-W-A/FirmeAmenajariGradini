import ListSearchInputs from "./ListSearchInputs";

const ListSearch = ({
  className = "",
  judete,
  categorii,
  localitati = [],
  landingRoutes = [],
}) => {
  return (
    <div className={`home_adv_srch_opt ${className}`}>
      <div className="tab-content home1_adsrchfrm">
        <div className="tab-pane fade show active">
          <ListSearchInputs
            judete={judete}
            categorii={categorii}
            localitati={localitati}
            landingRoutes={landingRoutes}
          />
        </div>
      </div>
    </div>
  );
};

export default ListSearch;
