import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import ContactRows from "../components/ContactRows.jsx";
import Head from "../components/Head.jsx";
import PageHero from "../components/PageHero.jsx";
import Reveal from "../components/Reveal.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import { contact, formEndpoint, sectors } from "../data.js";

export default function Devis() {
  useDocumentTitle("Demande de devis");
  const [params] = useSearchParams();            // /devis?secteur=agricole pré-sélectionne le secteur
  const preset = sectors.find((s) => s.slug === params.get("secteur"))?.name ?? "";
  const [status, setStatus] = useState("idle");  // idle | sending | sent | error

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form));
    if (formEndpoint) {
      setStatus("sending");
      try {
        const r = await fetch(formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) });
        if (!r.ok) throw new Error();
        setStatus("sent"); form.reset();
      } catch { setStatus("error"); }
    } else {
      // Sans service d'envoi configuré : ouvre le client mail avec le message pré-rempli
      const body = `Nom : ${d.name}\nSociété : ${d.company || "-"}\nEmail : ${d.email}\nTéléphone : ${d.phone || "-"}\nSecteur : ${d.sector || "-"}\n\n${d.message || ""}`;
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`Demande de devis – ${d.sector || "SEGI"}`)}&body=${encodeURIComponent(body)}`;
      setStatus("sent");
    }
  };

  return (<>
    <PageHero crumb="Devis" title="Demandez votre devis gratuit" text="Décrivez votre projet : nos ingénieurs reviennent vers vous." />
    <section><div className="w ct">
      <Reveal variant="left">
        <Head k="Votre projet" title="Une question avant de commencer ?" text="Vous pouvez aussi nous joindre directement :" />
        <ContactRows only={["phone", "email", "hours"]} />
      </Reveal>
      <Reveal variant="right">
        <form onSubmit={submit}>
          <h3>Formulaire de demande</h3>
          <input name="name" placeholder="Nom complet" required autoComplete="name" />
          <input name="company" placeholder="Société (facultatif)" autoComplete="organization" />
          <input name="email" type="email" placeholder="Email" required autoComplete="email" />
          <input name="phone" type="tel" placeholder="Téléphone (facultatif)" autoComplete="tel" />
          <select name="sector" defaultValue={preset} key={preset}>
            <option value="">Secteur concerné</option>
            {sectors.map((s) => <option key={s.slug}>{s.name}</option>)}
          </select>
          <textarea name="message" rows="6" placeholder="Décrivez votre projet (lieu, surface, besoin, délai…)" required />
          <button className="btn" disabled={status === "sending"}>{status === "sending" ? "Envoi…" : "Envoyer ma demande"}</button>
          <p role="status" className={`fmsg ${status}`}>
            {status === "sent" && (formEndpoint ? "Merci, votre demande a bien été envoyée. Nous vous répondons rapidement." : "Votre messagerie s’ouvre avec la demande pré-remplie : il ne reste qu’à l’envoyer.")}
            {status === "error" && `L’envoi a échoué. Écrivez-nous directement à ${contact.email}.`}
          </p>
        </form>
      </Reveal>
    </div></section>
  </>);
}