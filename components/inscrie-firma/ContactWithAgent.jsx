"use client";

import { submitForm } from "@/utils/submitForm";
import { useState } from "react";
import { AlertModal } from "../common/AlertModal";
import { useSpamGuard } from "../common/forms/SpamGuard";
import {
  CERERE_FIELDS as FIELDS,
  lengthProps,
  PHONE_HINT,
  PHONE_PATTERN,
} from "@/lib/forms/rules";

const ContactWithAgent = () => {
  // Definește stările pentru fiecare câmp de input
  const [judet, setJudet] = useState("");
  const [localitate, setLocalitate] = useState("");
  const [nume, setNume] = useState("");
  const [numeFirma, setNumeFirma] = useState("");
  const [telefon, setTelefon] = useState("");
  const [email, setEmail] = useState("");
  const [descriereFirma, setDescriereFirma] = useState("");
  const [alert, setAlert] = useState({ message: "", type: "" });
  const [sending, setSending] = useState(false);
  const spamGuard = useSpamGuard();

  const showAlert = (message, type) => {
    setAlert({ message, type });
  };

  const closeAlert = () => {
    setAlert({ message: "", type: "" });
  };

  // Funcția de submit pentru formular
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);

    const result = await submitForm("/api/cereri", {
      judet,
      localitate,
      nume,
      numeFirma,
      telefon,
      email,
      descriereFirma,
      ...spamGuard.payload(),
    });
    setSending(false);

    if (!result.ok) {
      showAlert(
        result.error ||
          "A apărut o eroare la trimiterea cererii. Te rugăm să încerci din nou.",
        "danger"
      );
      return;
    }

    showAlert(
      "Cererea de înscriere a fost trimisă cu succes! Te vom contacta curând.",
      "success"
    );

    // Resetează câmpurile formularului
    setJudet("");
    setLocalitate("");
    setNume("");
    setNumeFirma("");
    setTelefon("");
    setEmail("");
    setDescriereFirma("");
    spamGuard.reset();
  };

  return (
    <>
      <div className="container py-sm-5 py-2" id="contact-form">
        <div className="row">
          <div className="col-md-12 order-3 order-md-1">
            <form onSubmit={handleSubmit}>
              {spamGuard.field}
              <div className="sasw_list mb0">
                <div className="row">
                  <div className="col-md-6">
                    <ul className="list-unstyled">
                      <li className="search_area">
                        <div className="form-group mb-3">
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Judet"
                            aria-label="Județ"
                            autoComplete="address-level1"
                            {...lengthProps(FIELDS.judet)}
                            value={judet}
                            onChange={(e) => setJudet(e.target.value)}
                            required
                          />
                        </div>
                      </li>
                      <li className="search_area">
                        <div className="form-group mb-3">
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Localitate"
                            aria-label="Localitate"
                            autoComplete="address-level2"
                            {...lengthProps(FIELDS.localitate)}
                            value={localitate}
                            onChange={(e) => setLocalitate(e.target.value)}
                            required
                          />
                        </div>
                      </li>
                      <li className="search_area">
                        <div className="form-group mb-3">
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Nume"
                            aria-label="Nume"
                            autoComplete="name"
                            {...lengthProps(FIELDS.nume)}
                            value={nume}
                            onChange={(e) => setNume(e.target.value)}
                            required
                          />
                        </div>
                      </li>
                      <li className="search_area">
                        <div className="form-group mb-3">
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Nume firma"
                            aria-label="Nume firmă"
                            autoComplete="organization"
                            {...lengthProps(FIELDS.numeFirma)}
                            value={numeFirma}
                            onChange={(e) => setNumeFirma(e.target.value)}
                            required
                          />
                        </div>
                      </li>
                    </ul>
                  </div>
                  <div className="col-md-6">
                    <ul className="list-unstyled">
                      <li className="search_area">
                        <div className="form-group mb-3">
                          <input
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            pattern={PHONE_PATTERN}
                            title={PHONE_HINT}
                            {...lengthProps(FIELDS.telefon)}
                            className="form-control"
                            placeholder="Telefon"
                            aria-label="Telefon"
                            value={telefon}
                            onChange={(e) => setTelefon(e.target.value)}
                            required
                          />
                        </div>
                      </li>
                      <li className="search_area">
                        <div className="form-group mb-3">
                          <input
                            type="email"
                            className="form-control"
                            placeholder="E-mail"
                            aria-label="Email"
                            autoComplete="email"
                            {...lengthProps(FIELDS.email)}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                          />
                        </div>
                      </li>
                    </ul>
                  </div>
                  <div className="col-md-12">
                    <ul className="list-unstyled">
                      <li className="search_area">
                        <div className="form-group mb-3">
                          <textarea
                            id="form_message"
                            name="form_message"
                            className="form-control"
                            rows="5"
                            required
                            {...lengthProps(FIELDS.descriereFirma)}
                            placeholder="Descrie firma"
                            aria-label="Descrie firma"
                            value={descriereFirma}
                            onChange={(e) => setDescriereFirma(e.target.value)}
                          ></textarea>
                        </div>
                      </li>
                      <li>
                        <div className="search_option_button">
                          <button
                            type="submit"
                            className="btn btn-thm custom-button-width mx-auto"
                            disabled={sending}
                          >
                            {sending ? "Se trimite..." : "Trimite"}
                          </button>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
      {alert.message && (
        <AlertModal
          message={alert.message}
          type={alert.type}
          onClose={closeAlert}
        />
      )}
    </>
  );
};

export default ContactWithAgent;
