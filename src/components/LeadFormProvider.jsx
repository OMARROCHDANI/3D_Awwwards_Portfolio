import { useCallback, useMemo, useState } from "react";
import { LeadFormContext } from "../context/leadForm";
import { track } from "../lib/tracking";
import LeadModal from "./LeadModal";

const LeadFormProvider = ({ children }) => {
  const [modal, setModal] = useState(null);

  const openForm = useCallback((location, prefill = {}) => {
    track("form_open", { location });
    setModal({ location, prefill });
  }, []);

  const value = useMemo(() => ({ openForm }), [openForm]);

  return (
    <LeadFormContext.Provider value={value}>
      {children}
      {modal && (
        <LeadModal
          location={modal.location}
          prefill={modal.prefill}
          onClose={() => setModal(null)}
        />
      )}
    </LeadFormContext.Provider>
  );
};

export default LeadFormProvider;
