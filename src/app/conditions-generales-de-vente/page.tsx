import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout, LegalSection } from "@/components/site/LegalLayout";
import { LEGAL, MARQUEUR, SITE_URL } from "@/lib/data";
import { CARE, DEPOSIT_RATE, QUOTE_REQUIRED, formatPrice } from "@/lib/offers";

export const metadata: Metadata = {
  title: "Conditions générales de vente",
  description: "Conditions générales de vente de BLOO.",
  alternates: { canonical: "/conditions-generales-de-vente" },
  robots: { index: false, follow: true },
};

/*  Bandeau de tête, distinct des marqueurs eux-mêmes : ceux-ci
    signalent un CHAMP manquant (voir MARQUEUR dans data.ts), celui-ci
    signale l&apos;état d&apos;ensemble du document. Sobre par choix — ni le
    ton d&apos;alerte de la bannière de chantier qu&apos;il remplace, ni la
    couleur vive réservée aux marqueurs inline. */
function AvisNonOpposabilite() {
  return (
    <div className="rounded-xl border border-white/10 bg-night-900/60 px-4 py-3 text-xs leading-relaxed text-ink-faint">
      Tant qu&apos;un marqueur entre crochets (par exemple {MARQUEUR.siren})
      subsiste sur cette page, les présentes CGV sont incomplètes et non
      opposables : {LEGAL.brand} ne peut pas s&apos;en prévaloir à l&apos;égard
      d&apos;un client.
    </div>
  );
}

/*  Rédaction complète — seules les données d&apos;identité listées dans
    MARQUEUR (data.ts) restent en attente. Voir l&apos;avertissement en
    tête de ce fichier et le bandeau ci-dessus : ce texte n&apos;est pas
    opposable tant qu&apos;un marqueur subsiste, et doit être revu par un
    professionnel du droit avant mise en ligne. */
export default function ConditionsGeneralesDeVente() {
  return (
    <LegalLayout title="Conditions générales de vente" updated={MARQUEUR.dateMiseEnLigne}>
      <AvisNonOpposabilite />

      <LegalSection title="Article 1 — Objet et champ d&apos;application">
        <p>
          {LEGAL.brand}, {LEGAL.status.toLowerCase()}, immatriculée sous le
          numéro SIREN {LEGAL.siren} (immatriculation du {LEGAL.immatriculation}
          ), code APE {LEGAL.ape}, dont le siège est situé {LEGAL.adresse}{" "}
          (ci-après « BLOO » ou « le Prestataire »), propose des prestations de
          conception de sites internet (offre PRÉSENCE), de conception de
          créatifs publicitaires (offre SIGNAL), de prestations combinant les
          deux (offre ONDE DE CHOC), d&apos;analyse de présence digitale (BLOO
          AUDIT) et de maintenance (BLOO CARE, article 9), telles que décrites
          sur le site {SITE_URL.replace("https://", "")} et précisées dans le
          devis accepté par le client.
        </p>
        <p>
          Les présentes conditions générales de vente (les « CGV ») régissent
          l&apos;ensemble de ces prestations. Toute commande implique leur
          acceptation sans réserve par le client (ci-après « le Client »),
          qui prévalent sur tout autre document sauf dérogation expresse et
          écrite figurant au devis.
        </p>
        <p>
          BLOO exerce une activité de prestations de services réservée aux
          professionnels. BLOO ne contracte pas avec des consommateurs au sens
          de l&apos;article liminaire du Code de la consommation et n&apos;a
          désigné aucun médiateur de la consommation au sens de l&apos;article
          L612-1 du même code.
        </p>
        <p>
          Par exception, l&apos;article L221-3 du Code de la consommation
          étend certaines protections consommateurs au client non-professionnel,
          lorsque deux conditions sont cumulativement réunies : l&apos;objet du
          contrat n&apos;entre pas dans le champ de l&apos;activité principale
          du Client, et le Client emploie cinq salariés ou moins. Un Client qui
          ne remplit pas ces deux conditions cumulativement est un
          professionnel de plein droit au sens des présentes CGV. Les
          conséquences de cette exception sont traitées à l&apos;article 10.
        </p>
      </LegalSection>

      <LegalSection title="Article 2 — Devis, commande et périmètre">
        <p>
          Les prix, offres et descriptions figurant sur le site sont fournis à
          titre indicatif et n&apos;engagent pas BLOO. Seul le devis établi
          pour le Client et accepté par lui fait foi : il précise le
          périmètre de la prestation, son prix, ses délais et ses modalités de
          paiement.
        </p>
        <p>
          Le devis est valable 30 jours à compter de sa date d&apos;émission.
          Passé ce délai, il doit être confirmé ou renouvelé avant toute
          exécution.
        </p>
        <p>
          Le contrat est formé lorsque deux conditions sont cumulativement
          réunies : l&apos;acceptation écrite du devis par le Client, et le
          versement de l&apos;acompte prévu à l&apos;article 3. Tant que ces
          deux conditions ne sont pas réunies, BLOO n&apos;est engagée à
          aucune prestation.
        </p>
        <p>
          Le périmètre défini au devis est limitatif. À titre d&apos;exemple,
          {" "}{QUOTE_REQUIRED.join(", ")} ne sont pas compris dans un
          périmètre standard. Toute demande du Client sortant du périmètre
          convenu fait l&apos;objet d&apos;un devis complémentaire, exécuté
          seulement après acceptation écrite et, le cas échéant, versement
          d&apos;un acompte correspondant.
        </p>
      </LegalSection>

      <LegalSection title="Article 3 — Prix et modalités de paiement">
        <p>
          Les prix sont exprimés en euros. TVA non applicable, article 293 B
          du Code général des impôts, {LEGAL.brand} étant une micro-entreprise
          bénéficiant de la franchise en base de TVA. Si BLOO venait à
          dépasser les seuils de cette franchise, la TVA deviendrait
          applicable de plein droit, au taux en vigueur, sur les prestations
          facturées postérieurement au dépassement, sans qu&apos;il soit
          besoin d&apos;un avenant aux présentes.
        </p>
        <p>
          Pour les prestations ponctuelles, le prix est payable en deux
          temps : un acompte de {DEPOSIT_RATE * 100} % à la commande, valant
          confirmation de commande au sens de l&apos;article 2, et le solde à
          la livraison, contre facture, payable à 15 jours.
        </p>
        <p>
          Pour les prestations proposées sous forme d&apos;abonnement, le prix
          est facturé mensuellement et d&apos;avance, pour toute la durée
          d&apos;engagement minimale précisée au devis — à titre d&apos;exemple,
          3 mois minimum pour les formules SIGNAL récurrentes, 12 mois pour
          BLOO CARE (article 9).
        </p>
        <p>
          Tout retard de paiement entraîne, de plein droit et sans mise en
          demeure préalable, l&apos;exigibilité de pénalités de retard
          calculées au taux d&apos;intérêt appliqué par la Banque centrale
          européenne à son opération de refinancement la plus récente, majoré
          de 10 points, ainsi qu&apos;une indemnité forfaitaire pour frais de
          recouvrement de 40 €, conformément aux articles L441-10 et D441-5 du
          Code de commerce. Cette indemnité est due sans préjudice
          d&apos;une indemnisation complémentaire si les frais de recouvrement
          effectivement engagés l&apos;excèdent.
        </p>
        <p>
          Si le Client abandonne le projet après versement de l&apos;acompte,
          celui-ci reste acquis à BLOO à titre d&apos;indemnité
          d&apos;immobilisation. Les travaux déjà réalisés au-delà de ce
          montant sont facturés en complément, au prorata de leur avancement.
        </p>
      </LegalSection>

      <LegalSection title="Article 4 — Délais et obligations des parties">
        <p>
          Le délai de réalisation annoncé au devis ne court qu&apos;à compter
          de la réception, par BLOO, de l&apos;intégralité des éléments
          nécessaires à l&apos;exécution de la prestation : textes définitifs,
          photos et visuels en résolution exploitable, logo et éléments de
          charte graphique, accès aux comptes et services existants
          (hébergement, nom de domaine, réseaux sociaux).
        </p>
        <p>
          Tout retard dans la transmission de ces éléments, ou toute
          transmission incomplète, suspend le délai à due concurrence, sans
          indemnité à la charge de BLOO.
        </p>
        <p>
          Le Client désigne un interlocuteur unique, habilité à valider les
          orientations du projet et à réceptionner les livrables. Cet
          interlocuteur répond aux sollicitations de BLOO sous 5 jours
          ouvrés.
        </p>
        <p>
          En l&apos;absence de réponse du Client pendant 30 jours consécutifs,
          le projet est réputé suspendu. Sa reprise est subordonnée à une
          nouvelle planification, fonction des disponibilités de BLOO.
        </p>
      </LegalSection>

      <LegalSection title="Article 5 — Livraison, recette et cycles de retours">
        <p>
          Sauf mention contraire du devis, la prestation inclut deux cycles de
          retours. Chaque cycle correspond à une demande de modifications
          transmise par écrit, en une seule fois, regroupant l&apos;ensemble
          des remarques du Client. Tout cycle supplémentaire fait l&apos;objet
          d&apos;un devis complémentaire.
        </p>
        <p>
          Les retours portent sur des non-conformités entre le livrable et le
          périmètre défini au devis. Une demande relevant d&apos;une
          préférence esthétique ou d&apos;un changement d&apos;avis sur un
          point déjà validé ne constitue pas une non-conformité.
        </p>
        <p>
          À défaut de réserves écrites et motivées transmises par le Client
          dans les 10 jours ouvrés suivant la mise à disposition du livrable,
          celui-ci est réputé accepté sans réserve, et le solde prévu à
          l&apos;article 3 devient immédiatement exigible.
        </p>
      </LegalSection>

      <LegalSection title="Article 6 — Propriété intellectuelle">
        <p>
          Jusqu&apos;au paiement intégral du prix convenu, l&apos;ensemble des
          livrables demeure la propriété de BLOO : le Client ne dispose
          d&apos;aucun droit d&apos;exploitation, de reproduction ou de
          représentation sur ceux-ci avant ce paiement.
        </p>
        <p>
          À compter du paiement intégral, BLOO cède au Client les droits
          d&apos;exploitation sur les livrables finaux, pour la durée légale
          de protection, pour le monde entier, et pour tout support en lien
          avec l&apos;activité du Client.
        </p>
        <p>
          Cette cession exclut : le code source des composants et outils
          réutilisables propres à BLOO ; les bibliothèques, polices et médias
          tiers utilisés sous licence, qui restent la propriété de leurs
          titulaires — le Client en bénéficie dans la limite des droits
          d&apos;usage attachés à ces licences. Les maquettes et versions non
          retenues au cours du projet restent, en toute hypothèse, la
          propriété de BLOO.
        </p>
      </LegalSection>

      <LegalSection title="Article 7 — Contenus fournis par le client">
        <p>
          Le Client garantit détenir l&apos;ensemble des droits nécessaires
          sur les textes, images, logos, marques et vidéos qu&apos;il transmet
          à BLOO, et garantit BLOO contre tout recours d&apos;un tiers à ce
          titre, y compris les frais de défense raisonnablement engagés.
        </p>
        <p>
          BLOO peut refuser d&apos;intégrer tout contenu manifestement
          illicite ou contrefaisant, sans que ce refus n&apos;engage sa
          responsabilité ni ne suspende ses propres obligations.
        </p>
        <p>
          Pour les prestations impliquant l&apos;apparition de personnes
          physiques, le Client recueille et fournit à BLOO les autorisations
          de droit à l&apos;image nécessaires, préalablement à la production.
        </p>
      </LegalSection>

      <LegalSection title="Article 8 — Contenus produits numériquement">
        <p>
          Certains créatifs publicitaires livrés par BLOO, notamment dans le
          cadre de l&apos;offre SIGNAL, sont produits à l&apos;aide d&apos;outils
          de création numérique, sans tournage, sans comédien et sans
          logistique de production. Le Client en est informé avant toute
          commande et l&apos;accepte en validant le devis correspondant.
        </p>
        <p>
          BLOO respecte les obligations de transparence applicables à la
          production de contenus synthétiques, notamment celles issues du
          règlement européen sur l&apos;intelligence artificielle, lorsqu&apos;elles
          s&apos;appliquent aux contenus livrés.
        </p>
        <p>
          Ces contenus ne constituent, en aucune circonstance, des témoignages
          ou avis de consommateurs réels. Le Client s&apos;interdit de les
          présenter comme tels et reste seul responsable d&apos;un usage
          contraire à cet engagement.
        </p>
      </LegalSection>

      <LegalSection title="Article 9 — BLOO CARE">
        <p>
          BLOO CARE est un abonnement de maintenance au prix de{" "}
          {formatPrice(CARE.price)} par {CARE.billingPeriod}. {CARE.commitment}{" "}
          Elle est incluse de façon obligatoire dans les offres PRÉSENCE et
          ONDE DE CHOC.
        </p>
        <ul className="flex list-none flex-col gap-2">
          {CARE.included.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          <strong className="text-ink">{CARE.excludedTitle}.</strong> Toute
          nouvelle page, nouvelle fonctionnalité, refonte graphique ou
          campagne publicitaire fait l&apos;objet d&apos;un devis distinct,
          exécuté seulement après acceptation du Client. Aucune facture
          n&apos;est émise sans validation préalable de ce devis.
        </p>
        <p>
          Le nom de domaine du site reste, pendant toute la durée de
          l&apos;abonnement, enregistré au nom du Client, qui en est
          titulaire. En cas de résiliation, BLOO procède, une fois et
          gratuitement, à la migration du site vers l&apos;hébergement
          désigné par le Client, ou lui remet une archive exploitable de
          celui-ci.
        </p>
        <p>
          En cas d&apos;impayé, BLOO adresse une relance au Client. À défaut
          de régularisation dans un délai de 30 jours, le service peut être
          suspendu ; l&apos;archive du site est alors remise au Client. BLOO
          ne conserve, en aucun cas, le site ou le nom de domaine à titre de
          garantie de paiement.
        </p>
      </LegalSection>

      <LegalSection title="Article 10 — Droit de rétractation">
        <p>
          Le droit de rétractation ne s&apos;applique qu&apos;au Client
          remplissant cumulativement les deux conditions de l&apos;article
          L221-3 du Code de la consommation, décrites à l&apos;article 1. Le
          Client professionnel qui ne les remplit pas ne bénéficie d&apos;aucun
          droit de rétractation.
        </p>
        <p>
          Lorsqu&apos;il s&apos;applique, ce droit s&apos;exerce dans un délai
          de 14 jours à compter de la conclusion du contrat, conformément à
          l&apos;article L221-18 du Code de la consommation.
        </p>
        <p>
          Le Client qui souhaite que l&apos;exécution commence avant
          l&apos;expiration de ce délai en fait la demande expresse et écrite.
          Il reconnaît que, si la prestation est pleinement exécutée avant la
          fin du délai, il perd son droit de rétractation (article L221-28 du
          Code de la consommation). S&apos;il se rétracte alors que
          l&apos;exécution est en cours, il reste redevable du montant
          correspondant à la part déjà exécutée (article L221-25 du même
          code).
        </p>
        <div className="rounded-2xl border border-glow/25 bg-glow/6 p-5 text-sm leading-relaxed text-ink-dim">
          <p className="text-ink">
            Mention à faire signer sur le devis, pour tout Client concerné par
            l&apos;article L221-3 :
          </p>
          <p className="mt-2 italic">
            « Je demande expressément à BLOO de commencer l&apos;exécution de
            la prestation avant l&apos;expiration du délai de rétractation de
            14 jours. Je reconnais que si la prestation est pleinement
            exécutée avant la fin de ce délai, je perds mon droit de
            rétractation. Si je me rétracte alors que la prestation est en
            cours d&apos;exécution, je resterai redevable du montant
            correspondant à la part déjà exécutée. »
          </p>
        </div>
      </LegalSection>

      <LegalSection title="Article 11 — Responsabilité, garanties et résiliation">
        <p>
          BLOO est tenue à une obligation de moyens. Sa responsabilité, tous
          préjudices confondus, est plafonnée au montant effectivement versé
          par le Client au titre de la prestation concernée. Sont exclus les
          dommages indirects, notamment toute perte de chiffre d&apos;affaires,
          de clientèle, de données ou préjudice d&apos;image.
        </p>
        <p>
          BLOO ne garantit aucun résultat commercial ni aucun positionnement
          dans les moteurs de recherche. BLOO n&apos;est pas responsable des
          indisponibilités imputables à des prestataires tiers (hébergeur,
          bureau d&apos;enregistrement de noms de domaine, plateformes
          publicitaires ou réseaux sociaux).
        </p>
        <p>
          BLOO garantit la conformité du livrable pendant 30 jours à compter
          de sa livraison, pour les seuls dysfonctionnements techniques qui
          lui sont imputables. Cette garantie exclut les dysfonctionnements
          résultant d&apos;une modification apportée par le Client ou par un
          tiers après livraison.
        </p>
        <p>
          En cas de manquement de l&apos;une des parties à ses obligations,
          l&apos;autre partie peut résilier le contrat après mise en demeure
          écrite restée sans effet pendant 15 jours. Aucune des parties
          n&apos;est responsable d&apos;un manquement résultant d&apos;un cas
          de force majeure au sens de l&apos;article 1218 du Code civil.
        </p>
      </LegalSection>

      <LegalSection title="Article 12 — Confidentialité, référence et litiges">
        <p>
          Chaque partie s&apos;engage à conserver confidentielles les
          informations de nature confidentielle dont elle aurait connaissance
          à l&apos;occasion du contrat, et à ne les utiliser qu&apos;aux fins
          de celui-ci.
        </p>
        <p>
          Sauf opposition écrite du Client, BLOO peut citer son nom, reproduire
          son logo et présenter les réalisations effectuées pour son compte
          dans son portfolio et ses supports de communication.
        </p>
        <p>
          Les données à caractère personnel sont traitées conformément à la{" "}
          <Link
            href="/politique-de-confidentialite"
            className="text-ink underline underline-offset-4"
          >
            politique de confidentialité
          </Link>{" "}
          de BLOO.
        </p>
        <p>
          Les présentes CGV sont soumises au droit français. Tout litige
          relève de la compétence exclusive du tribunal de commerce du
          ressort du siège social de BLOO, y compris en cas de pluralité de
          défendeurs ou d&apos;appel en garantie. Cette clause ne s&apos;applique
          pas au Client relevant de l&apos;article L221-3 dans les conditions
          de l&apos;article 1 : pour ce Client, les règles de compétence de
          droit commun s&apos;appliquent.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
