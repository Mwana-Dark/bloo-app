// Un exemple par métier : [icône, petite ligne, grande ligne, choix éventuels [bouton, réponse affichée, étape suivante]].
const V = 'C’est vous qui décidez';
export const METIERS = {
  artisan: { fin: 'Vous étiez sous un évier. C’est réglé.', e: [
    ['whatsapp', '12 h 08, un client écrit', '« Ma chaudière fuit, vous passez quand ? »'],
    ['agent', 'L’assistant répond', 'Urgence repérée. Adresse et photo demandées.'],
    ['googlecalendar', 'Votre agenda est lu', 'Un trou aujourd’hui à 16 h 30.'],
    ['vous', V, 'On confirme 16 h 30 ?', [['Oui', '16 h 30, confirmé.', 'Client prévenu, intervention dans votre suivi.'], ['Plutôt demain', 'Demain matin, proposé.', 'Nouveau créneau envoyé au client.']]],
    ['googlesheets', 'Tout est noté', 'Client prévenu, intervention dans votre suivi.']] },
  boutique: { fin: 'La commande est prête. Il ne reste que le carton à fermer.', e: [
    ['shopify', '9 h 14, une commande tombe', 'N° 1048, deux articles, 64 €.'],
    ['stripe', 'Le paiement est vérifié', '64 € reçus, facture créée.'],
    ['gmail', 'La cliente est prévenue', 'Facture et suivi du colis envoyés.'],
    ['vous', V, 'Plus que 3 pièces. On recommande ?', [['Oui', 'Réassort demandé.', 'Stock à jour, fournisseur prévenu.'], ['Pas maintenant', 'Pas maintenant.', 'Stock à jour, rappel prévu lundi.']]],
    ['googlesheets', 'Le tableau suit', 'Stock à jour, fournisseur prévenu.']] },
  resto: { fin: 'Le service n’a pas attendu.', e: [
    ['whatsapp', '12 h 47, en plein service', '« Un menu pour 14 vendredi, c’est possible ? »'],
    ['agent', 'L’assistant répond', 'Budget et allergies demandés.'],
    ['googlecalendar', 'Les réservations sont lues', 'La salle du fond est libre vendredi.'],
    ['vous', V, 'Menu à 32 €, on le propose ?', [['Oui', 'Menu à 32 €, proposé.', 'Menu envoyé, réponse attendue.'], ['Je l’appelle', 'Vous l’appelez.', 'Son numéro est en haut de votre liste.']]],
    ['gmail', 'La suite est prête', 'Menu envoyé, réponse attendue.']] },
  cabinet: { fin: 'Personne n’a renommé un seul fichier.', e: [
    ['gmail', '8 h 02, un document arrive', 'releve_mars_final(2).pdf'],
    ['agent', 'Il est lu et renommé', 'Morel, relevé bancaire, mars.'],
    ['googledrive', 'Il est rangé', 'Dossier Morel, 7 pièces sur 8.'],
    ['vous', V, 'Il manque le RIB. On le réclame ?', [['Oui', 'RIB réclamé.', 'Demande envoyée, rappel jeudi.'], ['Je l’appelle', 'Vous l’appelez.', 'Appel noté dans votre journée.']]],
    ['notion', 'Le dossier avance', 'Demande envoyée, rappel jeudi.']] },
  immo: { fin: 'Un message du soir, une visite dans la semaine.', e: [
    ['gmail', '22 h 15, une demande arrive', '« Le T3 est-il toujours disponible ? »'],
    ['agent', 'L’assistant répond', 'Oui. Budget, date et situation demandés.'],
    ['googlecalendar', 'Les visites sont groupées', 'Trois visites jeudi, à la suite.'],
    ['vous', V, 'Dossier complet. On le reçoit jeudi ?', [['Oui', 'Jeudi, 17 h.', 'Visite confirmée, adresse envoyée.'], ['Plutôt vendredi', 'Vendredi, proposé.', 'Nouveau créneau envoyé.']]],
    ['whatsapp', 'Le visiteur a sa réponse', 'Visite confirmée, adresse envoyée.']] }
};
