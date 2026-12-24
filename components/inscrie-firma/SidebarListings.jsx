import PrivacyNote from "@/components/common/forms/PrivacyNote";
import ContactWithAgent from "./ContactWithAgent";

const SidebarListings = ({ firma }) => {
  return (
    <div className="sidebar_listing_grid1">
      <div className="sidebar_listing_list">
        <div className="sidebar_advanced_search_widget">
          <h2 className="fz40 ml5">Formular de înscriere</h2>
          <p className="fz20 ml5">
            Înscrie firma ta de amenajări grădini în director ca să poată fi găsită de clienții din zona ta.
          </p>
          <PrivacyNote className="fz20 ml5">
            Folosim datele din formular doar ca să verificăm firma și să te
            contactăm despre înscriere.
          </PrivacyNote>
          <ContactWithAgent firma={firma} />
        </div>
      </div>
      {/* End filter and search area */}
    </div>
  );
};

export default SidebarListings;
