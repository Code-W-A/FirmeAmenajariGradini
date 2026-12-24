import DescriptionsText from "./DescriptionsText";

const TabDetailsContent = ({ firma }) => {
  return (
    <>
      <div className="tab-content" id="myTabContent2">
        <div
          className="tab-pane fade show active"
          id="description"
          role="tabpanel"
        >
          <div className="product_single_content">
            <div className="mbp_pagination_comments">
              <div className="mbp_first media">
                <div className="media-body agent-desc">
                  <DescriptionsText firma={firma} />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* End Description details content*/}
      </div>
      {/* End tab-content */}
    </>
  );
};

export default TabDetailsContent;
