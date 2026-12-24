import ContactWithAgent from "../../components/common/agent-view/ContactWithAgent";

const SidebarListings = ({ firma }) => {
  return (
    <div className="sidebar_listing_grid1">
      <div className="sidebar_listing_list">
        <div className="sidebar_advanced_search_widget">
          <h2 className="fz40 ml5">Contact</h2>
          <ContactWithAgent firma={firma} />
        </div>
      </div>
      {/* End filter and search area */}
    </div>
  );
};

export default SidebarListings;
