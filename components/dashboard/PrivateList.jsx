"use client";

import { useEffect, useState } from "react";
import { authentication } from "@/firebase";
import { handleGetFirestore } from "@/utils/firestoreUtils";

// Lists what visitors sent through the site's forms. It loads in the browser,
// after login: read on the server, it would be part of the public page.
const PrivateList = ({ collection, children }) => {
  const [list, setList] = useState(null);
  const [note, setNote] = useState("Se încarcă…");

  useEffect(
    () =>
      authentication.onAuthStateChanged(async (user) => {
        setList(null);
        if (!user) return; // SidebarMenu opens the login page
        try {
          setList(await handleGetFirestore(collection));
        } catch (error) {
          console.error(`${collection}: not loaded`, error);
          setNote(
            error.code === "permission-denied"
              ? "Contul acesta nu are acces la listă."
              : "Lista nu a putut fi încărcată. Reîncarcă pagina."
          );
        }
      }),
    [collection]
  );

  return list ? children(list) : <p>{note}</p>;
};

export default PrivateList;
