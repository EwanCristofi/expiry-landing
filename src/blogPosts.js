export const blogPosts = [
  {
    slug: 'interpreter-dates-peremption-exp-best-before-end',
    title:
      'EXP 01/2027, Best before end, à utiliser avant fin… : comment bien interpréter les dates de péremption en pharmacie ?',
    seoTitle: 'Interpréter EXP et Best before end : règle en pharmacie',
    description:
      'EXP 01/2027 ou Best before end : la date court jusqu’au dernier jour du mois. Règles médicaments, DM, DDM, cosmétiques et textes officiels à appliquer.',
    date: '2026-12-06',
    dateLabel: '6 décembre 2026',
    readingTime: '8 min',
    keywords: [
      'date de péremption pharmacie',
      'EXP MM/AAAA',
      'Best before end',
      'DDM DLC',
      'dispositifs médicaux',
      'PAO cosmétique',
      'Code de la santé publique',
    ],
    relatedSlugs: ['reception-produits-date-courte', 'controle-peremptions-pharmacie'],
    content: [
      {
        type: 'p',
        text: 'Au comptoir comme en réserve, la question revient régulièrement. Une boîte indique EXP : 01/2027. Est-elle périmée dès le 1er janvier 2027, ou utilisable jusqu’au 31 janvier 2027 inclus ? Selon la réponse, l’équipe retire trop tôt (perte de marge) ou, à l’inverse, laisse circuler un produit hors délai (risque réglementaire et patient).',
      },
      {
        type: 'p',
        text: 'Entre collègues, les interprétations divergent souvent : certains lisent « janvier = dès le début du mois », d’autres appliquent la fin de mois « au feeling ». Ce flou n’est pas anodin. Il multiplie les retraits prématurés, les discussions inutiles et, parfois, les erreurs de dispensation. Voici la règle exacte, catégorie par catégorie, avec les références officielles.',
      },
      {
        type: 'h2',
        text: 'La règle fondamentale : mois/année = toujours le dernier jour du mois',
      },
      {
        type: 'p',
        text: 'Lorsqu’une date de péremption (ou de durabilité) est indiquée au format MM/AAAA ou AAAA-MM, sans jour précis, elle court jusqu’au dernier jour du mois inclus.',
      },
      {
        type: 'ul',
        items: [
          'EXP : 01/2027 = valable jusqu’au 31 janvier 2027 inclus.',
          'Le produit est périmé à compter du 1er février 2027.',
          'Même logique pour « Best before end : 01/2027 », « À utiliser avant fin 01/2027 » ou « 2027-01 ».',
        ],
      },
      {
        type: 'h3',
        text: 'Quand un jour exact apparaît (JJ/MM/AAAA)',
      },
      {
        type: 'p',
        text: 'Si la mention comporte un jour précis (par exemple 15/01/2027), la limite est ce jour inclus. Passé 23 h 59 le 15 janvier 2027, le produit n’est plus utilisable / dispensable selon sa catégorie réglementaire.',
      },
      {
        type: 'h3',
        text: 'Le piège des mois à 28, 29 ou 30 jours',
      },
      {
        type: 'p',
        text: 'La « fin de mois » n’est pas toujours le 31. Pour février, la date limite d’un format MM/AAAA tombe le 28 (ou le 29 en année bissextile). Pour avril, juin, septembre et novembre, c’est le 30. Exemple : EXP : 02/2027 = valable jusqu’au 28 février 2027 inclus (2027 n’étant pas bissextile).',
      },
      {
        type: 'h2',
        text: 'Décryptage par catégorie de produits en officine',
      },
      {
        type: 'h3',
        text: 'Médicaments (EXP : 01/2027 ou « À utiliser jusqu’au : 01/2027 »)',
      },
      {
        type: 'p',
        text: 'Pour les médicaments, la date de péremption est une limite stricte : aucune dispensation n’est autorisée au-delà du dernier jour du mois indiqué (ou du jour exact s’il est mentionné). Le 31 janvier 2027 inclus, la boîte EXP 01/2027 peut encore être délivrée ; dès le 1er février 2027, elle doit être retirée du circuit de vente.',
      },
      {
        type: 'ul',
        items: [
          'Code de la santé publique, article R.5121-138 : cadre français relatif à la date de péremption des médicaments.',
          'Directive européenne 2001/83/CE, article 54 : mentions obligatoires sur le conditionnement, dont la date de péremption.',
          'Recommandations EMA-QRD : précisent la présentation des dates sur les notices et étiquetages des médicaments à usage humain.',
        ],
      },
      {
        type: 'h3',
        text: 'Dispositifs médicaux (symbole du sablier + 2027-01 ou 01/2027)',
      },
      {
        type: 'p',
        text: 'Sur les dispositifs médicaux, le pictogramme du sablier (hourglass) signifie « à utiliser jusqu’à » / date limite d’utilisation. Associé à une date au format AAAA-MM ou MM/AAAA, il renvoie à nouveau à la fin du mois concerné : 2027-01 = utilisable jusqu’au 31 janvier 2027 inclus.',
      },
      {
        type: 'ul',
        items: [
          'Règlement européen (UE) 2017/745 (MDR), Annexe I : exigences générales de sécurité et de performance, dont l’indication de la date limite d’utilisation lorsque pertinente.',
          'Norme ISO 15223-1 : symboles utilisés pour l’étiquetage des dispositifs médicaux, notamment le sablier pour la date limite.',
        ],
      },
      {
        type: 'h3',
        text: 'Compléments alimentaires et diététique (Best before end / DDM)',
      },
      {
        type: 'p',
        text: 'Les mentions « Best before end : 01/2027 » ou « À consommer de préférence avant fin 01/2027 » correspondent à une Date de Durabilité Minimale (DDM, anciennement DLUO). Elle ne doit pas être confondue avec une DLC (« À consommer jusqu’au »), réservée surtout aux denrées très périssables.',
      },
      {
        type: 'ul',
        items: [
          'DDM : au-delà de la date, le produit n’est pas automatiquement dangereux, mais peut perdre en qualité (goût, texture, teneur en actifs).',
          'DLC : date limite stricte de consommation ; au-delà, le produit ne doit plus être consommé.',
          'Règlement européen (UE) n° 1169/2011 (INCO), article 24 et Annexe X, point 1.c : lorsque seuls le mois et l’année sont indiqués, la date de durabilité minimale s’entend jusqu’à la fin du mois.',
        ],
      },
      {
        type: 'p',
        text: 'Bonne pratique officinale : même si une DDM dépassée n’est pas intrinsèquement dangereuse, le pharmacien retire le produit de la vente pour garantir la qualité organoleptique et la teneur en actifs annoncée au patient.',
      },
      {
        type: 'h3',
        text: 'Cosmétiques et dermo-cosmétique (sablier, « À utiliser avant fin » et PAO)',
      },
      {
        type: 'p',
        text: 'En cosmétique, la présence d’une date de durabilité minimale dépend de la durée de stabilité du produit. Si cette durée est inférieure ou égale à 30 mois, une date (« À utiliser avant fin… », sablier, etc.) doit figurer. Au-delà de 30 mois, c’est souvent le symbole PAO (Période Après Ouverture : 6M, 12M…) qui s’applique une fois le flacon ouvert.',
      },
      {
        type: 'ul',
        items: [
          'Règlement européen (CE) n° 1223/2009, article 19.1.c : mentions d’étiquetage relatives à la date de durabilité minimale et à la période après ouverture.',
          'Exemple : « À utiliser avant fin 01/2027 » sans jour = jusqu’au 31 janvier 2027 inclus pour un produit encore non ouvert, selon la mention apposée.',
          'Après ouverture, respectez en parallèle la PAO (6M, 12M…) indiquée sur le conditionnement.',
        ],
      },
      {
        type: 'h2',
        text: 'Tableau récapitulatif pratique',
      },
      {
        type: 'table',
        headers: [
          'Mention / Pictogramme sur la boîte',
          'Famille de produit',
          'Date limite exacte (exemple 01/2027)',
          'Référence réglementaire',
        ],
        rows: [
          [
            'EXP : 01/2027 / À utiliser jusqu’au : 01/2027',
            'Médicaments',
            '31/01/2027 inclus (périmé dès le 01/02/2027)',
            'CSP art. R.5121-138 ; Directive 2001/83/CE art. 54 ; EMA-QRD',
          ],
          [
            'Sablier + 2027-01 ou 01/2027',
            'Dispositifs médicaux',
            '31/01/2027 inclus',
            'Règlement (UE) 2017/745 MDR Annexe I ; ISO 15223-1',
          ],
          [
            'Best before end : 01/2027 / À consommer de préférence avant fin…',
            'Compléments / diététique (DDM)',
            '31/01/2027 inclus (retrait recommandé en officine)',
            'Règlement (UE) n° 1169/2011 art. 24 & Annexe X, 1.c',
          ],
          [
            'À utiliser avant fin 01/2027 / sablier / PAO 6M-12M',
            'Cosmétiques / dermo',
            '31/01/2027 inclus si date MM/AAAA ; sinon PAO après ouverture',
            'Règlement (CE) n° 1223/2009 art. 19.1.c',
          ],
        ],
      },
      {
        type: 'h2',
        text: 'Bibliographie et sources officielles',
      },
      {
        type: 'ol',
        items: [
          'Code de la santé publique, article R.5121-138 — date de péremption des médicaments.',
          'Directive 2001/83/CE du Parlement européen et du Conseil, article 54 — mentions du conditionnement des médicaments à usage humain.',
          'Recommandations EMA-QRD (Quality Review of Documents) — présentation des dates sur étiquetage et notice.',
          'Règlement (UE) 2017/745 relatif aux dispositifs médicaux (MDR), Annexe I — exigences de sécurité et de performance.',
          'Norme ISO 15223-1 — symboles pour l’étiquetage des dispositifs médicaux (dont le sablier).',
          'Règlement (UE) n° 1169/2011 concernant l’information des consommateurs sur les denrées alimentaires (INCO), article 24 et Annexe X, point 1.c — fin de mois lorsque seuls le mois et l’année sont indiqués.',
          'Règlement (CE) n° 1223/2009 relatif aux produits cosmétiques, article 19.1.c — date de durabilité minimale et période après ouverture (PAO).',
        ],
      },
      {
        type: 'h2',
        text: 'Comment expiry.fr élimine toute erreur d’interprétation au quotidien',
      },
      {
        type: 'p',
        text: 'Sur le terrain, le risque n’est pas seulement de « mal connaître la règle » : c’est de la recalculer à chaque scan, sous la pression du comptoir. expiry.fr traduit automatiquement les dates au format MM/AAAA — y compris celles issues du scan DataMatrix des médicaments — en date de fin de mois exacte (par exemple 31/01/2027). Plus de calcul mental, plus de confusion entre le 1er et le 31.',
      },
      {
        type: 'p',
        text: 'Avec expiry.fr, l’équipe consulte ensuite les échéances dans la vue de contrôle, mois par mois et zone par zone. Elle peut ainsi traiter en priorité les produits du mois en cours, organiser les retours fournisseurs dans les délais contractuels et éviter les pertes sèches. Couplé à une bonne procédure de réception, le suivi devient fiable pour toute l’officine.',
      },
      {
        type: 'p',
        parts: [
          {
            text: 'Pour sécuriser aussi le moment critique de l’arrivée des commandes, lisez notre guide pratique : ',
          },
          {
            text: 'Que faire en cas de réception de produits à date courte ?',
            to: '/blog/reception-produits-date-courte',
          },
          {
            text: ' Puis découvrez expiry.fr : scan ultrarapide, dates normalisées en fin de mois et contrôle par zones — essai gratuit 7 jours.',
          },
        ],
      },
    ],
  },
  {
    slug: 'reception-produits-date-courte',
    title: 'Que faire en cas de réception de produits à date courte ?',
    description:
      'Que faire face aux produits à date courte à la réception ? Seuils, FEFO, réclamations fournisseur et scan expiry pour protéger la marge officinale.',
    date: '2026-11-28',
    dateLabel: '28 novembre 2026',
    readingTime: '6 min',
    keywords: [
      'réception commande pharmacie',
      'produits à date courte',
      'FEFO pharmacie',
      'gestion des péremptions',
      'scan réception',
      'marge officinale',
    ],
    relatedSlugs: ['interpreter-dates-peremption-exp-best-before-end'],
    content: [
      {
        type: 'p',
        text: 'La réception des commandes est le moment où se joue, souvent en quelques minutes, la maîtrise des périmés et d’une partie de la marge officinale. Une boîte à date courte qui rejoint le rayon sans être signalée, c’est une perte sèche différée : trop tard pour la réclamation fournisseur, trop tard pour une mise en avant utile, et trop facile à oublier jusqu’au jour où elle finit en destruction.',
      },
      {
        type: 'p',
        text: 'Titulaires, préparateurs et responsables stock le savent : le déballage des bacs est sous pression (affluence, téléphone, urgences comptoir). Sans règles claires et sans outil adapté, le réflexe « on rangera / on vérifiera plus tard » l’emporte. Voici une méthode terrain, concrète et applicable dès la prochaine livraison.',
      },
      {
        type: 'h2',
        text: 'Les règles générales à appliquer dès le déballage',
      },
      {
        type: 'h3',
        text: '1. Définir un seuil clair de « date courte »',
      },
      {
        type: 'p',
        text: 'Sans seuil partagé par toute l’équipe, chacun interprète à sa façon. Fixez une règle simple, affichée près du poste de réception, et adaptez-la à la rotation du produit :',
      },
      {
        type: 'ul',
        items: [
          'Moins de 6 mois de durée de vie restante : seuil de vigilance pour les références à rotation normale (OTC, dermocosmétique courante, compléments fréquents).',
          'Moins de 12 mois : seuil plus strict pour les faibles rotations (niches, dosages peu prescrits, saisonniers hors saison, références à vente lente).',
          'Produits sensibles (frigos, stupéfiants, vaccins, dispositifs à faible volume) : seuil encore plus court, validé par le titulaire et rappelé dans la procédure qualité.',
        ],
      },
      {
        type: 'p',
        text: 'L’essentiel n’est pas d’avoir le seuil « parfait », mais un critère unique que préparateurs et pharmaciens appliquent de la même manière, bac après bac.',
      },
      {
        type: 'h3',
        text: '2. Ne jamais mélanger les lots : FEFO et isolation immédiate',
      },
      {
        type: 'p',
        text: 'Dès qu’une date courte est repérée, isolez la boîte (ou le lot) avant le rangement en rayon. Appliquez la règle FEFO (First Expired, First Out) : le lot qui expire en premier doit être placé en face avant et dispensé en priorité.',
      },
      {
        type: 'ul',
        items: [
          'Séparer physiquement les boîtes litigieuses (bac « dates courtes », zone tampon réception, ou emplacement dédié en réserve).',
          'Ne pas empiler un lot long derrière un lot court sans signalement visible et traçable.',
          'Vérifier le CIP / CIP13 et le numéro de lot avant de décider retour, avoir ou écoulement prioritaire.',
        ],
      },
      {
        type: 'h3',
        text: '3. Respecter les délais de réclamation fournisseur',
      },
      {
        type: 'p',
        text: 'La plupart des grossistes et laboratoires imposent un délai court pour signaler une anomalie de livraison : souvent 24 h à 72 h après réception. Passé ce délai, l’avoir ou l’échange devient difficile, voire impossible — surtout en parapharmacie.',
      },
      {
        type: 'ul',
        items: [
          'Photographier ou noter immédiatement le BL, le lot et la date de péremption litigieuse.',
          'Contacter le fournisseur dans la journée (ou au plus tard le lendemain ouvré) pour demander avoir, échange ou reprise selon le contrat.',
          'Conserver la preuve de la réclamation (e-mail, ticket SAV, annotation sur le BL) pour le suivi qualité et la comptabilité.',
        ],
      },
      {
        type: 'h3',
        text: '4. Arbitrer vite : retour fournisseur ou écoulement prioritaire',
      },
      {
        type: 'p',
        text: 'Tout n’a pas vocation à être renvoyé. L’arbitrage doit être rapide et pragmatique :',
      },
      {
        type: 'ul',
        items: [
          'Retour / avoir : produit hors seuil, faible rotation, valeur unitaire élevée, ou date trop courte pour être écoulée sereinement avant échéance.',
          'Écoulement prioritaire : référence à forte rotation, date encore compatible avec le rythme de vente — mise en avant comptoir, conseil ciblé, tête de gondole « à écouler », rappel à l’équipe du matin.',
          'Décision titulaire ou adjoint référent stock dès que le montant ou le risque patient le justifie : mieux vaut un choix clair le jour J qu’un flou en rayon trois semaines plus tard.',
        ],
      },
      {
        type: 'h3',
        text: '5. Bannir post-its et cahiers papier',
      },
      {
        type: 'p',
        text: 'Le post-it sur la boîte et le cahier de réception sont des faux amis : ils se détachent, se perdent, et surtout ils ne suivent plus le produit une fois rangé. La traçabilité disparaît au moment où on en a le plus besoin — lors du contrôle mensuel ou d’une alerte M / M+1.',
      },
      {
        type: 'p',
        text: 'Toute date courte identifiée à la réception doit être enregistrée dans un outil partagé par l’équipe, consultable plus tard, et capable de rappeler l’échéance avant qu’il ne soit trop tard.',
      },
      {
        type: 'h2',
        text: 'Comment automatiser le réflexe dès la réception avec expiry',
      },
      {
        type: 'p',
        text: 'La méthode ci-dessus tient sur le papier. Sur le terrain, elle s’écroule si chaque boîte impose une double saisie (BL + LGO + cahier + rappel oral). C’est exactement ce que expiry a été conçu pour éviter.',
      },
      {
        type: 'h3',
        text: 'Un seul scan à réception, plus de double saisie',
      },
      {
        type: 'p',
        text: 'Avec expiry, un seul scan à réception suffit pour identifier le produit et l’insérer dans la base à vérifier. Pas de resaisie CIP, pas de ligne Excel, pas de note collée sur le bac : le produit et sa date de péremption sont capturés au moment où l’équipe les a sous les yeux.',
      },
      {
        type: 'h3',
        text: 'Moins de 2 clics, sans ralentir le déballage',
      },
      {
        type: 'p',
        text: 'Le geste reste compatible avec le rythme des livraisons : en moins de 2 clics, le produit et sa date sont enregistrés et classés par zone. Les bacs continuent de défiler ; seules les dates courtes (ou les références que vous choisissez de tracer) entrent dans le suivi. L’objectif n’est pas d’alourdir la réception, c’est de transformer l’exception en réflexe durable.',
      },
      {
        type: 'h3',
        text: 'Suivi partagé, zéro oubli en rayon',
      },
      {
        type: 'p',
        text: 'Une fois le produit en base, expiry prend le relais : contrôle des échéances par mois et par zone, suivi partagé pour toute l’équipe, et marquage des contrôles effectués. Résultat concret : moins d’oublis en rayon, moins de boîtes découvertes trop tard, et une réduction mesurable des pertes sèches liées aux dates.',
      },
      {
        type: 'checklist',
        title: 'Les 5 réflexes à la réception',
        items: [
          'Appliquer le seuil de date courte (ex. < 6 mois, ou < 12 mois en faible rotation).',
          'Isoler immédiatement les lots litigieux et ranger en FEFO.',
          'Réclamer au fournisseur dans les 24 h à 72 h si un avoir ou un échange est possible.',
          'Arbitrer le jour même : retour vs écoulement prioritaire au comptoir.',
          'Scanner une fois dans expiry — jamais de post-it ni de cahier comme seule trace.',
        ],
      },
      {
        type: 'p',
        parts: [
          {
            text: 'Vous voulez sécuriser vos réceptions sans ralentir l’équipe ? Découvrez expiry : scan ultrarapide, suivi par zone et contrôle mensuel des échéances, avec un essai gratuit de 7 jours. Pour bien lire les mentions EXP, Best before end ou PAO sur les boîtes, consultez aussi : ',
          },
          {
            text: 'comment interpréter les dates de péremption en pharmacie',
            to: '/blog/interpreter-dates-peremption-exp-best-before-end',
          },
          { text: '.' },
        ],
      },
    ],
  },
  {
    slug: 'cout-perimes-pharmacie-les-etudes',
    title: 'Le coût des périmés en pharmacie : que disent les études ?',
    description:
      'Combien représente le coût des périmés en pharmacie et comment se prémunir de la perte ?',
    date: '2026-11-21',
    dateLabel: '21 novembre 2026',
    readingTime: '5 min',
    keywords: [
      'recherche des périmés',
      'gestion des péremptions',
      'gain de temps pharmacie',
      'rentabilité officine',
      'contrôle stock',
      'coût perte',
    ],
    content: [
      {
        type: 'p',
        text: 'Dans le quotidien d’une officine, la gestion des stocks est un exercice d’équilibriste. Entre les ruptures d’approvisionnement et le surstockage, un ennemi silencieux pèse directement sur la rentabilité de l’entreprise : les produits périmés. Souvent perçus comme une fatalité inhérente au métier, ils représentent en réalité une perte financière considérable.',
      },
      {
        type: 'p',
        text: 'Que disent réellement les chiffres et les études sur l’impact économique des périmés en pharmacie ? Tour d’horizon d’un gisement d’économies souvent sous-estimé.',
      },
      {
        type: 'h2',
        text: '1. Les chiffres clés : combien pèsent les périmés dans le bilan ?',
      },
      {
        type: 'p',
        text: 'Les études menées sur la gestion des stocks officinaux (notamment par des cabinets d’expertise comptable spécialisés comme Fiducial, KPMG ou des observatoires du secteur) convergent vers un constat alarmant :',
      },
      {
        type: 'ul',
        items: [
          'Entre 0,5 % et 1,5 % du chiffre d’affaires : c’est la part moyenne que représentent les pertes liées aux périmés et à la casse dans une pharmacie de taille moyenne.',
          'Jusqu’à 15 000 € à 30 000 € de perte par an : pour une officine réalisant un chiffre d’affaires moyen de 2 millions d’euros, une perte de 1 % équivaut à 20 000 € d’achat de marchandises jetées.',
          'Un impact démultiplié sur la marge nette : contrairement à une simple baisse de chiffre d’affaires, un produit périmé est une perte sèche. Pour compenser 10 000 € de produits périmés avec une marge nette moyenne de 5 % à 8 %, une pharmacie doit générer entre 125 000 € et 200 000 € de chiffre d’affaires supplémentaire.',
        ],
      },
      {
        type: 'h2',
        text: '2. Quelles sont les catégories de produits les plus touchées ?',
      },
      {
        type: 'p',
        text: 'Les analyses de démarque inconnue et de péremption montrent que toutes les zones de l’officine ne sont pas logées à la même enseigne :',
      },
      {
        type: 'ul',
        items: [
          'La parapharmacie et la dermocosmétique (40 % à 50 % des pertes) : soumis aux effets de mode, aux changements de packaging et à des rotations parfois plus lentes, ces produits sont les premiers touchés. De plus, les laboratoires reprennent rarement les invendus de parapharmacie.',
          'Les médicaments à prescription facultative (OTC) et compléments alimentaires : les achats en gros volumes pour obtenir de meilleures remises commerciales (les « opérations ») se retournent souvent contre l’officine lorsque les ventes ne suivent pas.',
          'Les médicaments remboursables (vignettes) : bien que la gestion informatisée (LGO) soit plus stricte sur ces références, les boîtes à faible rotation ou les dosages spécifiques finissent régulièrement dans les bacs Cyclamed.',
        ],
      },
      {
        type: 'h2',
        text: '3. Les coûts cachés que les études oublient souvent',
      },
      {
        type: 'p',
        text: 'Au-delà de la valeur faciale d’achat du produit jeté, les experts soulignent trois coûts indirects majeurs :',
      },
      {
        type: 'ul',
        items: [
          'Le temps humain (coût salarial) : vérifier manuellement les dates de péremption rayon par rayon mobilise l’équipe officinale (préparateurs, pharmaciens) pendant plusieurs heures chaque mois. C’est du temps qui n’est pas consacré au conseil au comptoir ou aux nouvelles missions (vaccination, entretiens pharmaceutiques).',
          'Le coût de destruction : bien que Cyclamed prenne en charge les médicaments rapportés par les patients, les périmés de stock (déchets d’activités économiques) doivent suivre des filières de destruction spécifiques et payantes.',
          'L’immobilisation de trésorerie : un produit qui dort en rayon pendant 18 mois avant de périmer est de la trésorerie bloquée qui aurait pu financer des produits à forte rotation.',
        ],
      },
      {
        type: 'h2',
        text: '4. Pourquoi les méthodes traditionnelles atteignent leurs limites ?',
      },
      {
        type: 'p',
        text: 'La majorité des pharmacies utilisent encore des méthodes manuelles : gommettes de couleur, cahiers de suivi, ou vérification visuelle lors du rangement des commandes. Si ces pratiques partent d’une bonne intention, elles souffrent de trois failles :',
      },
      {
        type: 'ul',
        items: [
          'L’oubli humain lors des périodes de forte affluence.',
          'L’absence d’alerte anticipée (on découvre le produit périmé le jour où l’on veut le vendre, ou trop tard pour le mettre en promotion).',
          'Le manque de visibilité globale sur les dates courtes à l’échelle de tout le stock.',
        ],
      },
      {
        type: 'h2',
        text: '5. Comment transformer cette perte en marge directe ?',
      },
      {
        type: 'p',
        text: 'Réduire de 50 % à 80 % ses pertes liées aux périmés est un objectif atteignable en mettant en place une stratégie proactive :',
      },
      {
        type: 'ul',
        items: [
          'Appliquer strictement la méthode FEFO (First Expired, First Out — premier périmé, premier sorti) plutôt que le FIFO classique.',
          'Négocier des clauses de reprise avec les laboratoires lors des commandes importantes en parapharmacie.',
          'Mettre en place des actions commerciales ciblées (têtes de gondole « anti-gaspi », remises de -30 % ou -50 %) 3 à 4 mois avant la date d’échéance.',
          'Automatiser le suivi des dates de péremption : l’utilisation d’outils dédiés permet de scanner les dates dès la réception ou lors d’un inventaire rapide, puis de contrôler les échéances mois par mois et zone par zone.',
        ],
      },
      {
        type: 'h2',
        text: 'Conclusion : ne laissez plus votre marge partir à la poubelle',
      },
      {
        type: 'p',
        text: 'Les études sont formelles : la gestion des périmés n’est pas un détail logistique, c’est l’un des leviers les plus rapides pour améliorer l’EBE (Excédent Brut d’Exploitation) d’une pharmacie sans avoir à recruter ni à agrandir sa surface de vente.',
      },
      {
        type: 'p',
        text: 'Vous souhaitez reprendre le contrôle sur les dates de péremption de votre officine ? Découvrez comment Expiry.fr aide les pharmaciens et leurs équipes à suivre les dates courtes, gagner du temps en rayon et protéger la marge liée au stock.',
      },
    ],
  },
  {
    slug: 'recherche-perimes-pharmacie-temps-perdu',
    title: 'La recherche des périmés en pharmacie : du temps perdu ?',
    description:
      'Passer des heures à fouiller les tiroirs pour traquer les dates courtes est souvent vécu comme une corvée non rentable. Comment transformer cette perte de temps en une routine ultra-rapide et lucrative ?',
    date: '2026-11-17',
    dateLabel: '17 novembre 2026',
    readingTime: '4 min',
    keywords: [
      'recherche des périmés',
      'gestion des péremptions',
      'gain de temps pharmacie',
      'rentabilité officine',
      'contrôle stock',
    ],
    content: [
      {
        type: 'p',
        text: 'En officine, le contrôle des dates de péremption traîne une mauvaise réputation : c’est long, répétitif, et cela ne rapporte aucun honoraire au comptoir. Face à l’accumulation des tâches quotidiennes, beaucoup d’équipes finissent par se poser la question : chercher les périmés n’est-il pas finalement du temps perdu ? La réponse est oui… si l’on s’y prend avec les mauvaises méthodes.',
      },
      {
        type: 'h2',
        text: 'Pourquoi le contrôle classique donne l’impression de perdre son temps',
      },
      {
        type: 'ul',
        items: [
          'Le syndrome de la chasse au trésor à l’aveugle : passer en revue des milliers de boîtes valables jusqu’en 2028 ou 2029 pour en dénicher trois qui périment le mois prochain revient à brasser de l’air.',
          'Le coût caché du temps d’équipe : mobiliser un préparateur ou un adjoint plusieurs heures par mois sur une tâche fastidieuse a un coût salarial direct, au détriment du conseil ou des nouvelles missions rémunérées.',
          'L’effet découragement des outils trop lourds : devoir compter chaque boîte, remplir un cahier papier illisible ou justifier un an plus tard le sort d’un produit sur une usine à gaz logicielle finit par lasser tout le monde.',
        ],
      },
      {
        type: 'h2',
        text: 'Le vrai prix de l’abandon : ce que coûte l’inaction',
      },
      {
        type: 'ul',
        items: [
          'Une hémorragie silencieuse de marge : une boîte jetée à la poubelle, c’est le bénéfice net de plusieurs ventes qui disparaît d’un coup.',
          'Le risque réglementaire et patient : laisser un produit périmé atteindre le comptoir engage la responsabilité du pharmacien et entame la confiance des patients.',
          'Les retours fournisseurs manqués : sans visibilité à M+2 ou M+3, l’officine passe à côté des fenêtres de reprise labo ou de mise en avant commerciale.',
        ],
      },
      {
        type: 'h2',
        text: 'Comment transformer cette corvée en routine de 15 minutes',
      },
      {
        type: 'ul',
        items: [
          'Cibler uniquement les urgences (fenêtre glissante M, M+1, M+2) au lieu de recontrôler tout le stock chaque mois.',
          'Supprimer la saisie administrative inutile : pas besoin de statistiques complexes ni de comptage fastidieux. Un scan, une date, un suivi zone par zone tant que le contrôle n’est pas terminé.',
          'Travailler en parallèle : grâce au scan rapide sur smartphone ou terminal, plusieurs membres de l’équipe peuvent balayer différentes zones simultanément.',
        ],
      },
      {
        type: 'h2',
        text: 'Conclusion',
      },
      {
        type: 'p',
        text: 'Chercher les périmés à l’ancienne est effectivement du temps perdu. Mais avec un outil simple et discipliné comme Expiry, centré sur le scan et le contrôle par mois et par zone sans alourdir le quotidien, ces 15 minutes mensuelles deviennent l’un des investissements les plus rentables de l’officine pour protéger sa marge.',
      },
    ],
  },
  {
    slug: 'scan-reception-vs-verification-annuelle',
    title:
      'Scanner à réception ou vérifier en rayon une fois par an : le grand débat des péremptions en pharmacie',
    description:
      'Faut-il scanner les dates de péremption dès l’arrivée des commandes ou privilégier un contrôle annuel en rayon ? Avantages, inconvénients et comparatif pour votre officine.',
    date: '2026-11-13',
    dateLabel: '13 novembre 2026',
    readingTime: '5 min',
    keywords: [
      'gestion des péremptions',
      'pharmacie',
      'réception commande',
      'inventaire péremptions',
      'officine',
    ],
    content: [
      {
        type: 'p',
        text: 'Le contrôle des dates de péremption est un sujet de débat permanent dans les officines. Deux écoles s’affrontent : scanner rigoureusement chaque boîte dès l’arrivée des commandes, ou bien mener un contrôle périodique (annuel ou semestriel) directement dans les rayons. Chaque méthode a ses partisans, ses forces et ses pièges.',
      },
      {
        type: 'h2',
        text: 'Option 1 : Scanner les dates de péremption à réception des commandes',
      },
      {
        type: 'p',
        text: 'Les plus : un scan exhaustif de toutes les dates entrantes et un gain de temps direct en rayon, puisque le stock est censé être déjà référencé.',
      },
      {
        type: 'p',
        text: 'Les moins :',
      },
      {
        type: 'ul',
        items: [
          'Un surcoût de temps non négligeable en réception, surtout en parapharmacie où les produits n’ont pas toujours de QR code standardisé et où la date doit être saisie à la main.',
          'L’aberration de scanner des péremptions à 3 ans alors que le produit sera vendu bien avant, ce qui alourdit inutilement la base de données avec des « produits fantômes » et fait perdre du temps lors des contrôles mensuels de présence.',
          'Ne prévient pas nécessairement les erreurs de FIFO (First In, First Out).',
        ],
      },
      {
        type: 'h2',
        text: 'Option 2 : La vérification des rayons (ex. une fois par an + suivi mensuel serré)',
      },
      {
        type: 'p',
        text: 'Les plus :',
      },
      {
        type: 'ul',
        items: [
          'Ne scanne que les produits réellement présents et arrivant à échéance dans une fenêtre utile (par exemple les 14 prochains mois), ce qui donne une liste de vérification beaucoup plus courte et ciblée chaque mois.',
          'Permet de mettre le doigt sur les erreurs de FIFO en croisant le terrain et la base.',
          'N’alourdit pas la base de données avec des milliers de produits fantômes à 3 ans.',
          'Permet à plusieurs personnes de travailler en même temps sur différentes zones de la pharmacie.',
        ],
      },
      {
        type: 'p',
        text: 'Les moins :',
      },
      {
        type: 'ul',
        items: [
          'Un temps d’inventaire ponctuel plus lourd (à nuancer face aux 300 jours par an perdus à tout scanner à réception).',
          'Une attention requise pour les produits à date courte (à traiter via un contrôle ciblé des échéances proches).',
        ],
      },
      {
        type: 'h2',
        text: 'En résumé : quelle méthode retenir ?',
      },
      {
        type: 'p',
        text: 'Chacune des deux méthodes présente un intérêt, mais la vérification ciblée en rayon offre des avantages majeurs d’optimisation de la base de données, évite l’engorgement de la réception des commandes et permet de tracer efficacement les erreurs de FIFO. L’essentiel est d’utiliser un outil souple qui s’adapte à votre rythme d’équipe sans alourdir le quotidien.',
      },
    ],
  },
  {
    slug: 'controle-peremptions-pharmacie',
    title: 'Comment organiser le contrôle des péremptions en pharmacie',
    seoTitle: 'Organiser le contrôle des péremptions en pharmacie',
    description:
      'Organiser le contrôle des péremptions en pharmacie : découpage en zones, fréquences adaptées, répartition d’équipe et suivi des vérifications en officine.',
    date: '2026-11-09',
    dateModified: '2026-12-15',
    dateLabel: '9 novembre 2026',
    readingTime: '6 min',
    keywords: [
      'contrôle des péremptions en pharmacie',
      'organiser le contrôle des péremptions',
      'zones de stockage officine',
      'suivi dates péremption',
      'planning contrôle pharmacie',
    ],
    relatedSlugs: ['reduire-pertes-medicaments-perimes', 'scan-stock-vs-listing-papier'],
    content: [
      {
        type: 'p',
        text: 'Le contrôle des péremptions en pharmacie ne se joue pas sur une journée d’inventaire isolée. Il tient dans une organisation claire : qui contrôle quoi, où, à quelle cadence, et comment on sait que le travail est fait. Sans ce cadre, les rayons visibles absorbent l’énergie de l’équipe pendant que frigos, niches et réserves secondaires restent en angle mort.',
      },
      {
        type: 'p',
        text: 'Ce guide propose une méthode opérationnelle : découpage, fréquences, répartition et traçabilité. Pour l’impact sur la marge et les pertes liées aux médicaments périmés, un autre article du blog approfondit le sujet financier.',
      },
      {
        type: 'h2',
        text: 'Pourquoi organiser le contrôle des péremptions ?',
      },
      {
        type: 'p',
        text: 'Un contrôle non organisé produit trois effets récurrents : les doublons (deux personnes sur le même tiroir), les trous (une zone entière oubliée plusieurs cycles) et l’absence de clôture (personne ne sait si le mois est terminé ou seulement commencé).',
      },
      {
        type: 'p',
        text: 'Structurer le suivi sécurise la dispensation et rend le temps d’équipe prévisible. Ce n’est pas une procédure lourde : c’est une règle du jeu partagée, assez simple pour survivre aux rushs de comptoir.',
      },
      {
        type: 'h2',
        text: 'Découper l’officine en zones de contrôle',
      },
      {
        type: 'p',
        text: 'Le découpage en zones est le socle de l’organisation. Sans périmètre nommé, impossible d’assigner, de prioriser ou de clôturer. Visez des zones que l’on peut réellement parcourir en une session courte, plutôt que de vastes « blocs » impossibles à finir.',
      },
      {
        type: 'h3',
        text: 'Exemples de zones utiles en officine',
      },
      {
        type: 'ul',
        items: [
          'Comptoir et linéaires à forte rotation',
          'Parapharmacie / dermocosmétique',
          'Réserve principale et réserves secondaires',
          'Frigos et produits thermosensibles',
          'Tiroirs, niches et emplacements peu visibles',
        ],
      },
      {
        type: 'p',
        text: 'Nommez chaque zone de façon stable (même libellé pour toute l’équipe) et notez son niveau de risque : rotation lente, accès rare, stock volumineux. Ce classement servira ensuite à caler la fréquence, sans traiter toute la pharmacie au même rythme.',
      },
      {
        type: 'h2',
        text: 'Définir une fréquence de contrôle adaptée',
      },
      {
        type: 'p',
        text: 'Il n’existe pas ici de fréquence unique présentée comme une obligation réglementaire : chaque officine ajuste selon son volume, ses zones et sa capacité d’équipe. En pratique, une cadence mensuelle sur les zones à risque, avec une fenêtre d’échéance courte (mois en cours et mois suivants), convient souvent mieux qu’un grand passage annuel abandonné dès le premier rush.',
      },
      {
        type: 'h3',
        text: 'Principes pour caler la cadence',
      },
      {
        type: 'ul',
        items: [
          'Zones à faible rotation ou peu visibles : passage plus fréquent.',
          'Linéaires très tournants : passage plus léger, centré sur les échéances proches.',
          'Fenêtre utile : prioriser M, M+1 et M+2 plutôt que de tout recontrôler.',
          'Zone toujours en retard : réduire le périmètre ou augmenter la fréquence.',
        ],
      },
      {
        type: 'p',
        text: 'Une fréquence écrite et tenue bat un planning ambitieux jamais respecté. Affichez la règle en une phrase : « ce mois-ci, zones A–D avant le 15 ; zones E–H avant la fin du mois ».',
      },
      {
        type: 'h2',
        text: 'Répartir les contrôles entre les collaborateurs',
      },
      {
        type: 'p',
        text: 'Titulaire, adjoints et préparateurs doivent pouvoir avancer en parallèle. La répartition échoue quand elle reste orale (« chacun fait un peu ») et réussit quand elle est nominative et limitée dans le temps.',
      },
      {
        type: 'ul',
        items: [
          'Assigner des zones à une personne (ou un binôme) pour la période.',
          'Éviter que deux collaborateurs ouvrent les mêmes tiroirs le même jour.',
          'Prévoir un créneau court et réaliste (début de journée, entre-deux, fin de service).',
          'Désigner un référent du mois : celui qui vérifie ce qui reste ouvert, sans transformer le contrôle en reporting lourd.',
        ],
      },
      {
        type: 'p',
        text: 'La règle métier vient avant l’outil : sans responsables de zones, aucun support (papier ou digital) ne corrige la confusion. Un logiciel peut ensuite aider à suivre l’avancement collectif, mais il ne remplace pas l’affectation claire.',
      },
      {
        type: 'h2',
        text: 'Suivre les produits vérifiés et les anomalies',
      },
      {
        type: 'p',
        text: 'Organiser le contrôle, c’est aussi savoir ce qui a été vu. Sans trace, le mois suivant recommence à zéro et les anomalies (date courte, emplacement douteux, lot à mettre en avant) se perdent dans le flux du comptoir.',
      },
      {
        type: 'ul',
        items: [
          'Marquer chaque zone comme « faite » uniquement lorsqu’elle a été parcourue.',
          'Noter les anomalies actionnables : retrait, mise en avant, vérification complémentaire.',
          'Limiter la fenêtre de travail aux échéances utiles pour ne pas noyer l’équipe dans des dates lointaines.',
          'Partager un point de situation court : zones closes, zones restantes, alertes du mois.',
        ],
      },
      {
        type: 'p',
        parts: [
          {
            text: 'Cette traçabilité sert d’abord l’organisation. Si vous cherchez à quantifier l’impact des oublis sur la marge, lisez ',
          },
          {
            text: 'comment réduire les pertes liées aux médicaments périmés en pharmacie',
            to: '/blog/reduire-pertes-medicaments-perimes',
          },
          { text: '.' },
        ],
      },
      {
        type: 'h2',
        text: 'Checklist pratique pour un contrôle régulier',
      },
      {
        type: 'checklist',
        title: 'Avant / pendant / après le cycle de contrôle',
        items: [
          'Mettre à jour la liste des zones et leur niveau de risque.',
          'Fixer la fenêtre d’échéances à traiter (ex. M à M+2).',
          'Répartir les zones entre les collaborateurs pour la période.',
          'Parcourir chaque zone assignée et signaler la clôture.',
          'Traiter les anomalies repérées (retrait, mise en avant, suivi).',
          'Clôturer le cycle : zones restantes et points à reporter au mois suivant.',
        ],
      },
      {
        type: 'p',
        text: 'Gardez cette checklist visible (tableau d’équipe, note partagée). Elle doit tenir en une minute de lecture : si elle devient un manuel, elle ne sera plus utilisée.',
      },
      {
        type: 'h2',
        text: 'Conclusion',
      },
      {
        type: 'p',
        text: 'Organiser le contrôle des péremptions en pharmacie, c’est découper l’officine, caler une fréquence tenable, nommer les responsables et tracer ce qui est fait. La méthode métier précède le choix du support.',
      },
      {
        type: 'p',
        parts: [
          { text: 'Pour faciliter cette organisation au quotidien, ' },
          { text: 'Expiry', to: '/' },
          {
            text: ' propose un logiciel dédié aux pharmacies d’officine : scan des produits (caméra ou douchette), zones de stockage, contrôle des échéances par mois et par zone, comptes collaborateurs, et nettoyage automatique des scans dont la date est dépassée depuis plus de trois mois. Essai gratuit de 7 jours.',
          },
        ],
      },
    ],
  },
  {
    slug: 'reduire-pertes-medicaments-perimes',
    title: 'Comment réduire les pertes liées aux médicaments périmés en pharmacie ?',
    seoTitle: 'Gestion des périmés en pharmacie : réduire les pertes',
    description:
      'Réduire les pertes liées aux médicaments périmés en officine : zones à risque, anticipation M+1/M+2, organisation d’équipe et suivi structuré des dates.',
    date: '2026-11-09',
    dateModified: '2026-12-15',
    dateLabel: '9 novembre 2026',
    readingTime: '6 min',
    keywords: [
      'gestion des périmés en pharmacie',
      'médicaments périmés',
      'contrôle des péremptions en officine',
      'marge pharmacie',
      'pertes stock officine',
    ],
    relatedSlugs: [
      'cout-perimes-pharmacie-les-etudes',
      'controle-peremptions-pharmacie',
      'scan-stock-vs-listing-papier',
    ],
    content: [
      {
        type: 'p',
        text: 'Les médicaments périmés ne sont pas une fatalité du métier : ils résultent souvent d’un suivi irrégulier, de zones oubliées et d’une anticipation trop tardive. Pour le titulaire, chaque boîte détruite est une perte sèche ; pour l’équipe, du temps passé à chercher ce qui aurait pu être traité plus tôt. Une gestion des péremptions en pharmacie plus claire protège la marge sans alourdir le comptoir.',
      },
      {
        type: 'p',
        parts: [
          {
            text: 'Voici une méthode opérationnelle pour réduire ces pertes. Pour l’angle économique, lisez aussi ',
          },
          {
            text: 'le coût des périmés en pharmacie : que disent les études ?',
            to: '/blog/cout-perimes-pharmacie-les-etudes',
          },
          { text: '.' },
        ],
      },
      {
        type: 'h2',
        text: 'Pourquoi les pertes liées aux périmés pèsent sur la marge',
      },
      {
        type: 'p',
        text: 'Un produit périmé n’est pas seulement un invendu : c’est un achat déjà payé qui ne génère plus aucune vente. Cette perte ne se rattrape pas au comptoir du lendemain. Elle s’accumule surtout sur les références à faible rotation ou stockées hors du flux habituel de rangement.',
      },
      {
        type: 'p',
        text: 'S’y ajoutent des coûts moins visibles. Le contrôle des péremptions en officine mobilise préparateurs et adjoints ; sans méthode, ce temps devient répétitif. Laisser une boîte hors délai jusqu’à la dispensation engage aussi la responsabilité de l’équipe et la confiance du patient.',
      },
      {
        type: 'h2',
        text: 'Cartographier les zones où les pertes se concentrent',
      },
      {
        type: 'p',
        text: 'Tout le stock ne présente pas le même risque. Une cartographie simple évite de tout contrôler chaque mois et de s’épuiser sur des rayons déjà maîtrisés.',
      },
      {
        type: 'h3',
        text: 'Faible rotation, niches et frigos',
      },
      {
        type: 'p',
        text: 'Priorisez les emplacements où la rotation est lente ou le rangement moins fluide : niches peu visibles, tiroirs du fond, frigos, réserves secondaires, produits saisonniers. C’est souvent là que les dates courtes s’accumulent hors du regard du comptoir.',
      },
      {
        type: 'h3',
        text: 'Découper l’officine pour ne plus contrôler au hasard',
      },
      {
        type: 'p',
        parts: [
          {
            text: 'Découpez la pharmacie en zones de travail (comptoir, parapharmacie, réserve, frigos, tiroirs) et attribuez une priorité à chacune. L’objectif : savoir chaque mois où l’équipe doit passer et ce qui a déjà été traité. Une méthode pas à pas est détaillée dans ',
          },
          {
            text: 'comment organiser le contrôle des péremptions en pharmacie',
            to: '/blog/controle-peremptions-pharmacie',
          },
          { text: '.' },
        ],
      },
      {
        type: 'h2',
        text: 'Anticiper les échéances plutôt que constater les périmés',
      },
      {
        type: 'p',
        text: 'Découvrir un produit le jour où il est périmé, c’est trop tard. La réduction des pertes repose sur une fenêtre d’anticipation courte, compatible avec le rythme de l’officine.',
      },
      {
        type: 'h3',
        text: 'Prioriser M, M+1 et M+2',
      },
      {
        type: 'p',
        text: 'Concentrez le suivi sur le mois en cours (M) et les deux mois suivants (M+1, M+2) plutôt que de recontrôler tout le stock. Cette fenêtre glissante laisse le temps de retirer, de mettre en avant un lot proche de la date limite, ou de vérifier une reprise fournisseur si elle est possible. Le reste du stock se balaye moins souvent, selon le risque de chaque zone.',
      },
      {
        type: 'h3',
        text: 'Actions concrètes avant la date limite',
      },
      {
        type: 'ul',
        items: [
          'Appliquer le FEFO (premier périmé, premier sorti) au rangement et à la préparation des commandes.',
          'Mettre en avant les lots à date courte, avec une consigne claire pour l’équipe.',
          'Signaler dès la réception les produits à échéance trop proche.',
          'Documenter ce qui a été contrôlé : sans trace, le mois suivant recommence à zéro.',
        ],
      },
      {
        type: 'h2',
        text: 'Organiser le contrôle à plusieurs sans doublons',
      },
      {
        type: 'p',
        text: 'En officine, le contrôle des dates échoue rarement par manque de bonne volonté : il échoue quand personne ne sait qui a fait quoi. Titulaire, adjoints et préparateurs doivent avancer en parallèle sans se marcher dessus.',
      },
      {
        type: 'ul',
        items: [
          'Assigner des zones nominatives pour la période (semaine ou mois).',
          'Clôturer une zone seulement lorsqu’elle a été parcourue et signalée comme telle.',
          'Éviter les doubles passages sur les mêmes tiroirs pendant que d’autres restent intacts.',
          'Prévoir un point court sur les dates critiques du mois, sans reporting lourd.',
        ],
      },
      {
        type: 'p',
        text: 'Cette organisation est d’abord une pratique métier. Un outil peut ensuite aider à répartir les zones et suivre l’avancement, mais la règle de responsabilité doit être claire avant le choix du support.',
      },
      {
        type: 'h2',
        text: 'Passer d’un suivi papier à un suivi tracé',
      },
      {
        type: 'p',
        parts: [
          {
            text: 'Le listing papier multiplie les ressaisies, les pages perdues et les zones oubliées. Un suivi tracé — scan des boîtes, historique de contrôle, vision par mois et par zone — réduit les oublis sans procédure lourde. Comparatif détaillé : ',
          },
          {
            text: 'scan de stock vs listing papier',
            to: '/blog/scan-stock-vs-listing-papier',
          },
          { text: '.' },
        ],
      },
      {
        type: 'p',
        text: 'L’essentiel n’est pas de digitaliser pour digitaliser : c’est de savoir quelles échéances restent à traiter et quelles zones ont déjà été contrôlées. Sans cette visibilité partagée, même une équipe motivée laisse des angles morts.',
      },
      {
        type: 'h2',
        text: 'Mettre en place une routine durable',
      },
      {
        type: 'p',
        text: 'La réduction des pertes tient dans une routine courte et répétée, plutôt que dans un grand inventaire annuel abandonné dès le premier rush de comptoir.',
      },
      {
        type: 'checklist',
        title: 'Routine mensuelle de contrôle des péremptions',
        items: [
          'Revoir la carte des zones et leur niveau de risque.',
          'Traiter en priorité la fenêtre M / M+1 / M+2.',
          'Répartir les zones entre les membres de l’équipe.',
          'Tracer chaque passage pour éviter les doublons.',
          'Clôturer le mois : zones restantes et actions sur dates courtes.',
        ],
      },
      {
        type: 'p',
        text: 'Si une zone est régulièrement en retard, réduisez son périmètre ou augmentez sa fréquence. Une routine réaliste vaut mieux qu’un planning parfait jamais tenu.',
      },
      {
        type: 'h2',
        text: 'Conclusion',
      },
      {
        type: 'p',
        text: 'Réduire les pertes liées aux médicaments périmés, c’est prioriser les zones à risque, anticiper les échéances et rendre le contrôle lisible pour toute l’équipe. La méthode métier vient en premier ; l’outil sert ensuite à la fiabiliser.',
      },
      {
        type: 'p',
        parts: [
          { text: 'Sur ' },
          { text: 'Expiry', to: '/' },
          {
            text: ', les pharmacies d’officine peuvent scanner les produits (caméra ou douchette), organiser le stock par zones, contrôler les échéances mois par mois, travailler à plusieurs avec des rôles, et laisser le service purger automatiquement les scans dont la date est dépassée depuis plus de trois mois. Essai gratuit de 7 jours.',
          },
        ],
      },
    ],
  },
  {
    slug: 'scan-stock-vs-listing-papier',
    title: 'Scan de stock vs listing papier : que choisir en pharmacie ?',
    description:
      'Comparatif pratique entre le contrôle papier et le scan digital pour la gestion des péremptions en officine.',
    date: '2026-11-09',
    dateLabel: '9 novembre 2026',
    readingTime: '4 min',
    keywords: ['scan stock pharmacie', 'contrôle péremptions', 'digitalisation officine'],
    content: [
      {
        type: 'p',
        text: 'Beaucoup d’officines utilisent encore des listings papier pour le contrôle des dates. Cette méthode fonctionne, mais elle devient vite limitée dès que le volume de stock augmente.',
      },
      {
        type: 'h2',
        text: 'Les limites du listing papier',
      },
      {
        type: 'ul',
        items: [
          'Temps de relecture et de resaisie élevés',
          'Risque d’erreur sur les CIP et les dates',
          'Pas de suivi clair par mois d’échéance et par zone',
          'Suivi difficile à partager dans l’équipe',
        ],
      },
      {
        type: 'h2',
        text: 'Les avantages du scan',
      },
      {
        type: 'p',
        text: 'Le scan sur smartphone, tablette ou douchette (lecteur code-barres en mode clavier / HID) accélère le contrôle et fiabilise la saisie. Les équipes suivent l’avancement zone par zone et peuvent corriger une erreur grâce à l’annulation du dernier scan.',
      },
      {
        type: 'h2',
        text: 'Quelle méthode adopter ?',
      },
      {
        type: 'p',
        text: 'Si votre officine cherche à gagner du temps tout en renforçant la conformité, le scan digital est généralement le plus rentable. Expiry a été conçu pour cette transition : simple à prendre en main, sans engagement, avec un essai gratuit de 7 jours.',
      },
    ],
  },
]

export function getPostBySlug(slug) {
  return blogPosts.find((post) => post.slug === slug)
}
