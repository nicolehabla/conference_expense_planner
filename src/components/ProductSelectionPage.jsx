import React, { useState } from "react";
import VenueSelection from "./VenueSelection";
import AddOnsSelection from "./AddOnsSelection";
import MealsSelection from "./MealsSelection";
import SummaryModal from "./SummaryModal";
import Navbar from "./Navbar";
import "./ProductSelectionPage.css";

function ProductSelectionPage() {
  const [showSummary, setShowSummary] = useState(false);
  const [selections, setSelections] = useState({});

  return (
    <>
      <Navbar onShowDetails={() => setShowSummary(true)} />
      <div className="product-selection">
        <h2>Product Selection</h2>

        {/* Only one Venue Section */}
        <VenueSelection selections={selections} setSelections={setSelections} />

        <AddOnsSelection selections={selections} setSelections={setSelections} />
        <MealsSelection selections={selections} setSelections={setSelections} />

        {showSummary && (
          <SummaryModal
            selections={selections}
            onClose={() => setShowSummary(false)}
          />
        )}
      </div>
    </>
  );
}

export default ProductSelectionPage;
