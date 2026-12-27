import AgencyDetails from "@/components/agency-details";
import CompanyCard from "@/components/listings/CompanyCard";
import PromotionSection from "./PromotionSection";

const FeaturedItem = ({ firme = [], params, renderMode, cardHeading }) => {
  const mode = renderMode || (params ? "detail" : "home");

  if (mode === "detail" && firme.length === 0) {
    return <PromotionSection params={params} />;
  }

  if (mode === "detail") {
    return firme
      .slice(0, 1)
      .map((item) => <AgencyDetails key={item._id || item.slug} firma={item} />);
  }

  return firme.map((item, idx) => (
    <CompanyCard
      key={item._id || item.id || item.documentId || item.slug}
      firma={item}
      heading={cardHeading}
      priority={idx === 0 && mode === "listing"}
    />
  ));
};

export default FeaturedItem;
