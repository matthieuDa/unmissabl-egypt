# Unmissabl — Premier lot SEO

Contrôle du 2 décembre 2026. Les modifications sont sur la branche locale `codex/unmissabl-seo-lot-1`. Le site public a servi de référence de comparaison. [Rapport SEO pour le développement](https://mattae.notion.site/Unmissabl-Rapport-SEO-pour-le-d-veloppement-42a2d6e3004d813bb089fcf476e0d73d?source=copy_link)

## Point de départ

Le rapport Notion indique 7 pages indexées selon le relevé Google du 27 novembre. Le relevé du sitemap du 2 décembre indique 184 URL découvertes par Google et par Bing. Le rapport de performances Google du 21 septembre au 30 novembre indique 36 impressions et 0 clic. La vérification technique du 2 décembre a retrouvé 184 URL dans chacun des sitemaps, public et local.

## Vérification des 12 URL

Dans le tableau, « propre URL » désigne le chemin de la ligne sous `https://unmissabl.com`. Le HTML et les en-têtes HTTP des 12 URL ont été vérifiés en local et en ligne. Les deux sitemaps contiennent les 12 URL. Chaque paire déclare ses deux variantes, elle-même comprise, et `x-default` pointe vers le français. Les liens entrants cités sont des liens HTML présents dans la version locale.

| URL | HTTP public / local | Sitemap public / local | `noindex` public / local | Canonique déclarée | Canonique Google | Variante `hreflang` réciproque | Exemple de lien HTML entrant | Search Console |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/fr/` | 200 / 200 | Oui / Oui | Absent / Absent | Propre URL | Non consultée | `/en/` | `/fr/work/` | Non consultée |
| `/en/` | 200 / 200 | Oui / Oui | Absent / Absent | Propre URL | Non consultée | `/fr/` | `/en/work/` | Non consultée |
| `/fr/work/` | 200 / 200 | Oui / Oui | Absent / Absent | Propre URL | Non consultée | `/en/work/` | `/fr/` | Demande antérieure signalée dans le rapport. État à vérifier. |
| `/en/work/` | 200 / 200 | Oui / Oui | Absent / Absent | Propre URL | Non consultée | `/fr/work/` | `/en/` | Demande antérieure signalée dans le rapport. État à vérifier. |
| `/fr/sectors/hospitality/` | 200 / 200 | Oui / Oui | Absent / Absent | Propre URL | Non consultée | `/en/sectors/hospitality/` | `/fr/` | Non consultée |
| `/en/sectors/hospitality/` | 200 / 200 | Oui / Oui | Absent / Absent | Propre URL | Non consultée | `/fr/sectors/hospitality/` | `/en/` | Non consultée |
| `/fr/sectors/travel/` | 200 / 200 | Oui / Oui | Absent / Absent | Propre URL | Non consultée | `/en/sectors/travel/` | `/fr/` | Non consultée |
| `/en/sectors/travel/` | 200 / 200 | Oui / Oui | Absent / Absent | Propre URL | Non consultée | `/fr/sectors/travel/` | `/en/` | Non consultée |
| `/fr/projects/elewana-collection/` | 200 / 200 | Oui / Oui | Absent / Absent | Propre URL | Non consultée | `/en/projects/elewana-collection/` | `/fr/sectors/hospitality/` | Non consultée |
| `/en/projects/elewana-collection/` | 200 / 200 | Oui / Oui | Absent / Absent | Propre URL | Non consultée | `/fr/projects/elewana-collection/` | `/en/sectors/hospitality/` | Non consultée |
| `/fr/contact/` | 200 / 200 | Oui / Oui | Absent / Absent | Propre URL | Non consultée | `/en/contact/` | `/fr/projects/elewana-collection/` | Non consultée |
| `/en/contact/` | 200 / 200 | Oui / Oui | Absent / Absent | Propre URL | Non consultée | `/fr/contact/` | `/en/projects/elewana-collection/` | Non consultée |

Le compte ouvert dans Search Console n’avait pas accès à la propriété Unmissabl. Le contrôle automatique a refusé le changement de compte, qui aurait ouvert l’accès à des données privées. La canonique choisie par Google et l’indexation par URL restent à vérifier.

## Changements en local

| Pages FR et EN | Changements |
| --- | --- |
| Accueil | Liens visibles vers les deux offres et toutes les réalisations, au-dessus de la grille sectorielle. |
| Réalisations | Titre et description propres au portfolio. |
| Hôtellerie | Titres de recherche « Production vidéo pour hôtels de luxe » et « Luxury hotel video production », suivis de la marque. Formats, types d’établissements et usages décrits dès l’ouverture. Liens vers le film Elewana et le devis hôtelier. |
| Voyage et destinations | Films de destination, formats courts et photographie pour le tourisme et le voyage. Liens vers le film Charentes Tourisme et le devis avec le secteur prérempli. |
| Elewana | Quatre établissements, crédits de l’équipe, film et galerie. Liens vers l’offre Hôtellerie et le devis prérempli avec le projet. |
| Contact | Titre et description dédiés. Récapitulatif du contexte pour un devis lié à l’offre Voyage. |

Chaque page a un titre et une description de recherche propres à sa langue. Les accroches éditoriales des deux offres sont conservées. Les intitulés de l’offre Voyage sont à relire avant publication.

Le cas Elewana documente les lieux, les rôles et les médias consultables. Le brief initial, les contraintes de tournage, la liste complète des livrables et les usages effectifs attendent la confirmation du responsable de la production. [Portfolio du projet](https://dumontfilms.ca/projects/elewana-collection)

## Contrôles fonctionnels

- Les 12 pages ont été vérifiées à 390 et 1 280 px. Chacune a un titre principal et tient dans la largeur de l’écran.
- Sur mobile et ordinateur, les deux parcours ont enregistré un brief fictif avec le contexte attendu, Elewana en français et Voyage en anglais. Les films et formulaires s’ouvrent dans la langue du parcours. Le formulaire de prévisualisation enregistre les données localement.
- Astro a généré 194 pages. Le contrôle Astro, les 13 478 vérifications de contenu et les 30 tests automatisés ont réussi.

## Après une éventuelle mise en ligne

1. Inspecter les 12 URL corrigées dans Search Console et consigner la date, la canonique retenue par Google et l’état d’indexation. Vérifier les demandes déjà signalées pour les deux pages Réalisations.
2. Comparer les 28 jours avant et après publication pour les impressions et les clics hors marque des URL ciblées. Inclure les demandes de devis attribuables à la recherche si la donnée est disponible.
3. Dans un deuxième lot, tester sur une réalisation éligible un lecteur accessible dès le chargement, une miniature stable et les données `VideoObject`. [Guide Google sur les vidéos](https://developers.google.com/search/docs/appearance/video)

## Relevé Search Console du 4 décembre 2026

La propriété unmissabl.com affiche 9 pages indexées et 30 pages non indexées. L’inspection des 12 URL prioritaires confirme 7 pages indexées. Pour chacune, Google retient l’URL inspectée, qui correspond à la canonique déclarée. [Rapport d’indexation](https://search.google.com/search-console/index?resource_id=sc-domain%3Aunmissabl.com)

| Page | Français | Anglais |
| --- | --- | --- |
| Accueil | Indexée | Indexée |
| Réalisations | Indexée | Indexée |
| Hôtellerie | Détectée, actuellement non indexée | Détectée, actuellement non indexée |
| Voyage | Indexée | Détectée, actuellement non indexée |
| Elewana | URL inconnue de Google | Détectée, actuellement non indexée |
| Contact | Indexée | Indexée |

L’inspection indique « Sans objet » pour la canonique des cinq URL non indexées. Ces résultats portent sur le site en ligne au moment du contrôle. La prochaine version reste en local.

Le 4 décembre, Google a confirmé l’ajout de cinq URL à la file d’attente d’exploration prioritaire après une demande dans Search Console.

- `/fr/sectors/hospitality/` et `/en/sectors/hospitality/`
- `/en/sectors/travel/`
- `/fr/projects/elewana-collection/` et `/en/projects/elewana-collection/`

Leur indexation effective reste à constater dans l’inspection des URL.

## Relevé du 7 décembre 2026

L’inspection confirme que les cinq URL demandées le 4 décembre sont désormais indexées. Le rapport du domaine affiche 136 pages indexées et 18 non indexées. Sur ces 18 URL, 9 sont des variantes avec une canonique correcte, 3 redirigent et 1 porte une directive `noindex`. Les cinq URL explorées sans indexation comprennent une ancienne adresse HTTP et quatre réalisations anglophones. [Rapport des pages](https://search.google.com/search-console/index?resource_id=sc-domain%3Aunmissabl.com)

Le rapport vidéo, mis à jour le 3 décembre, recense 3 vidéos indexées et 61 exclues au motif que la vidéo ne constitue pas le contenu principal d’une page de lecture. Priorité au test d’une fiche projet centrée sur son film, avec lecteur détectable au chargement, miniature stable et données `VideoObject`. [Rapport des vidéos](https://search.google.com/search-console/video-index?resource_id=sc-domain%3Aunmissabl.com)

Le sitemap servi par le domaine contient encore 184 URL. Les trois pages Yachting figurent dans les 187 URL du sitemap local. Après mise en ligne, vérifier leurs réponses HTTP, leurs canoniques et leur présence dans le sitemap public avant de demander leur indexation.
