import { createContext, useContext } from "react";

export const LeadFormContext = createContext({ openForm: () => {} });

// openForm(location, prefill): location names the button for analytics,
// prefill pre-selects answers, e.g. { need: "A landing page", package: "Landing Page" }.
export const useLeadForm = () => useContext(LeadFormContext);
