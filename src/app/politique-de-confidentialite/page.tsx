import type { Metadata } from "next";
import { LegalLayout, LegalSection } from "@/components/site/LegalLayout";
import { LEGAL } from "@/lib/data";

export const metadata: Metadata = {
  title: "Politique de confidentialité (RGPD)",
  description: "Quelles données BLOO collecte, pourquoi, combien de temps, et comment exercer vos droits.",
  alternates: { canonical: "/politique-de-confidentialite" },
  robots: { index: true, follow: true },
};

const A = "text-ink underline underline-offset-4";

export default function PolitiqueDeConfidentialite() {
  return (
    <LegalLayout title="Politique de confidentialité" updated="23 décembre 2026">
      <LegalSection title="En résumé">
        <p>
          Pas de compte, pas de pistage publicitaire, pas de mesure
          d&apos;audience. Nous traitons seulement ce que vous nous envoyez
          (formulaire ou e-mail), pour vous répondre et, si vous devenez
          client, pour exécuter la prestation. Nous ne vendons ni ne louons
          vos données.
        </p>
      </LegalSection>

      <LegalSection title="Responsable du traitement">
        <p>
          {LEGAL.exploitant}, entrepreneur individuel (EI), nom commercial{" "}
          {LEGAL.brand}, SIREN {LEGAL.siren}. Contact :{" "}
          <a href={`mailto:${LEGAL.email}`} className={A}>{LEGAL.email}</a>
        </p>
      </LegalSection>

      <LegalSection title="Données collectées et finalités">
        <p>
          <strong className="text-ink">Demande de plan gratuit</strong> (page
          d&apos;accueil) : adresse e-mail, description de la tâche, outils
          utilisés (facultatif) et formule choisie. Finalité : vous envoyer le
          plan et son prix. Base légale : mesures précontractuelles prises à
          votre demande (article 6.1.b du RGPD). N&apos;y mettez pas de
          données sur vos propres clients.
        </p>
        <p>
          <strong className="text-ink">Demande de pub</strong> (page
          « Commander ou nous écrire ») : prénom, adresse e-mail, téléphone
          (facultatif), profil professionnel, besoin, budget indicatif et
          votre message. Finalité : répondre à votre demande et vous faire
          une proposition. Base légale : mesures précontractuelles prises à
          votre demande (article 6.1.b du RGPD). Aucun formulaire n&apos;est
          envoyé sans que vous cochiez la case d&apos;accord.
        </p>
        <p>
          <strong className="text-ink">E-mails</strong> envoyés à {LEGAL.email} :
          adresse, nom éventuel et contenu du message, pour vous répondre
          (intérêt légitime, article 6.1.f).
        </p>
        <p>
          <strong className="text-ink">Clients</strong> : coordonnées,
          éléments fournis pour la prestation (règles, accès, logo, photos),
          devis et factures, pour exécuter le contrat (6.1.b) et respecter
          nos obligations comptables (6.1.c).
        </p>
        <p>
          <strong className="text-ink">Sécurité des formulaires</strong> : pour
          bloquer les robots, nous vérifions un champ invisible, le temps de
          remplissage et le nombre d&apos;envois par adresse IP sur une heure.
          L&apos;adresse IP n&apos;est conservée qu&apos;en mémoire, le temps
          de ce contrôle (intérêt légitime : protéger le service).
        </p>
      </LegalSection>

      <LegalSection title="Durées de conservation">
        <p>
          Demandes et échanges sans suite : 3 ans après le dernier contact.
          Clients : pendant la relation, puis 5 ans (prescription) ; factures
          et pièces comptables : 10 ans, comme la loi l&apos;impose.
        </p>
      </LegalSection>

      <LegalSection title="Qui reçoit vos données">
        <p>
          Seul {LEGAL.exploitant} (BLOO) y a accès. Elles transitent par des
          prestataires techniques, dans la seule mesure nécessaire :
        </p>
        <ul className="flex list-disc flex-col gap-2 pl-5">
          <li>Vercel Inc. (États-Unis) : hébergement du site ;</li>
          <li>Resend (États-Unis) : envoi par e-mail des demandes du formulaire et de l&apos;accusé de réception ;</li>
          <li>Hostinger (Lituanie, UE) : messagerie {LEGAL.email} ;</li>
          <li>Google (Irlande / États-Unis) : tableur de suivi des contacts et des commandes ;</li>
          <li>Cal.com (États-Unis) : prise de rendez-vous, seulement si vous affichez le calendrier et réservez.</li>
        </ul>
        <p>
          Les transferts hors de l&apos;Union européenne s&apos;appuient sur
          les garanties du RGPD (cadre de protection des données UE–États-Unis
          ou clauses contractuelles types de la Commission européenne).
        </p>
      </LegalSection>

      <LegalSection id="cookies" title="Cookies et stockage local">
        <p>
          Le site ne dépose aucun cookie de mesure d&apos;audience ni de
          publicité. Il enregistre seulement, dans votre navigateur, votre
          choix sur les cookies (clé « bloo-cookies »), pour ne pas vous le
          redemander à chaque page.
        </p>
        <p>
          Le calendrier de rendez-vous, proposé après l&apos;envoi d&apos;une
          demande de pub, est fourni par Cal.com, qui dépose ses propres cookies.
          Il ne se charge que si vous l&apos;acceptez. Vous pouvez changer
          d&apos;avis à tout moment avec le lien « Gérer les cookies », en bas
          de cette page.
        </p>
      </LegalSection>

      <LegalSection title="Vos droits">
        <p>
          Vous pouvez accéder à vos données, les faire corriger ou effacer,
          limiter leur utilisation, vous y opposer et les récupérer
          (portabilité). Écrivez à{" "}
          <a href={`mailto:${LEGAL.email}`} className={A}>{LEGAL.email}</a> :
          réponse sous un mois au plus.
        </p>
        <p>
          Si vous estimez que vos droits ne sont pas respectés, vous pouvez
          saisir la CNIL (
          <a href="https://www.cnil.fr" className={A} rel="noopener noreferrer" target="_blank">cnil.fr</a>
          ).
        </p>
      </LegalSection>

      <LegalSection title="Sécurité">
        <p>
          Le site n&apos;est accessible qu&apos;en HTTPS (connexion chiffrée).
          Les clés d&apos;accès aux services ne sont jamais exposées dans les
          pages : elles restent côté serveur.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
