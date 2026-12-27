"use client";
import { telHref } from "@/utils/phone";

import { submitForm } from "@/utils/submitForm";
import React, { useState } from "react";
import { AlertModal } from "../AlertModal";
import PrivacyNote from "../forms/PrivacyNote";
import { useSpamGuard } from "../forms/SpamGuard";
import {
  lengthProps,
  MESAJ_FIELDS as FIELDS,
  PHONE_HINT,
  PHONE_PATTERN,
} from "@/lib/forms/rules";
import LazyLoadGoogleMap from "@/components/lazyLoadMap/LazyLoadGoogleMap";
import {
  dayLabel,
  priceRangeOf,
  validOpeningHours,
} from "@/utils/openingHours";

const ContactWithAgent = ({ firma }) => {
  // Definește stările pentru fiecare câmp de input
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [alert, setAlert] = useState({ message: "", type: "" });
  const [sending, setSending] = useState(false);
  const spamGuard = useSpamGuard();
  // Without a company (the /contact page) the message goes to the portal.
  const hasCompany = Boolean(firma);
  const openingHours = validOpeningHours(firma?.structuredData?.openingHours);
  const priceRange = priceRangeOf(firma);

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

    // The API resolves the company's email from its slug.
    const result = await submitForm("/api/mesaje", {
      name,
      phone,
      email,
      message,
      firmaSlug: firma?.slug || "",
      ...spamGuard.payload(),
    });
    setSending(false);

    if (!result.ok) {
      showAlert(
        result.error ||
          "Mesajul nu a putut fi trimis. Te rugăm să încerci din nou.",
        "danger",
      );
      return;
    }

    showAlert(
      "Mesajul a fost trimis cu succes! Te vom contacta curând.",
      "success",
    );

    // Resetează câmpurile formularului
    setName("");
    setPhone("");
    setEmail("");
    setMessage("");
    spamGuard.reset();
  };

  return (
    <>
      <div className="container py-sm-5 py-2" id="contact-form">
        <div className="row">
          <div
            className={
              hasCompany
                ? "col-md-4 order-3 order-md-1"
                : "col-md-10 col-lg-8 mx-auto"
            }
          >
            <form onSubmit={handleSubmit}>
              {spamGuard.field}
              <ul className="sasw_list mb0">
                <li className="search_area">
                  <div className="form-group mb-3">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Nume"
                      aria-label="Nume"
                      autoComplete="name"
                      {...lengthProps(FIELDS.name)}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                </li>
                <li className="search_area">
                  <div className="form-group mb-3">
                    <input
                      type="tel"
                      inputMode="tel"
                      className="form-control"
                      placeholder="Telefon"
                      aria-label="Telefon"
                      autoComplete="tel"
                      pattern={PHONE_PATTERN}
                      title={PHONE_HINT}
                      {...lengthProps(FIELDS.phone)}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>
                </li>
                <li className="search_area">
                  <div className="form-group mb-3">
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Email"
                      aria-label="Email"
                      autoComplete="email"
                      {...lengthProps(FIELDS.email)}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </li>
                <li className="search_area">
                  <div className="form-group mb-3">
                    <textarea
                      id="form_message"
                      name="form_message"
                      className="form-control"
                      rows="5"
                      required
                      {...lengthProps(FIELDS.message)}
                      placeholder="Mesaj"
                      aria-label="Mesaj"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    ></textarea>
                  </div>
                </li>
                <li>
                  <div className="search_option_button">
                    <button
                      type="submit"
                      className="btn btn-block btn-thm w-100"
                      disabled={sending}
                    >
                      {sending ? "Se trimite..." : "Trimite"}
                    </button>
                  </div>
                  <PrivacyNote>
                    {hasCompany
                      ? "Datele tale ajung la noi și la firma aleasă, doar ca să primești răspuns."
                      : "Folosim datele tale doar ca să îți răspundem."}
                  </PrivacyNote>
                </li>
              </ul>
            </form>
          </div>
          {hasCompany && (
            <>
              <div className="col-md-4 order-2 order-md-2 my-sm-0 my-2">
                <div className="contact-info">
                  {(firma?.telefonUnu || firma?.telefonDoi) && (
                    <>
                      <h3 className="h5 mt0">NUMAR TELEFON</h3>
                      {[firma?.telefonUnu, firma?.telefonDoi]
                        .filter(Boolean)
                        .map((phone) => (
                          <p key={phone}>
                            <a href={telHref(phone) || undefined}>{phone}</a>
                          </p>
                        ))}
                    </>
                  )}
                  {firma?.adresa && (
                    <>
                      <h3 className="h5">ADRESA</h3>
                      <p>{firma.adresa}</p>
                    </>
                  )}
                  {firma?.categorie && (
                    <>
                      <h3 className="h5">SERVICII</h3>
                      <p>{firma.categorie}</p>
                    </>
                  )}
                  {openingHours.length > 0 && (
                    <>
                      <h3 className="h5">PROGRAM</h3>
                      <ul className="list-unstyled">
                        {openingHours.map((item) => (
                          <li
                            key={`${item.dayOfWeek}-${item.opens}-${item.closes}`}
                          >
                            {dayLabel(item.dayOfWeek)}: {item.opens} -{" "}
                            {item.closes}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                  {priceRange && (
                    <>
                      <h3 className="h5">INTERVAL PRET</h3>
                      <p>{priceRange}</p>
                    </>
                  )}
                </div>
              </div>
              <div className="col-md-4 order-1 order-md-3">
                <LazyLoadGoogleMap firma={firma} />
              </div>
            </>
          )}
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
