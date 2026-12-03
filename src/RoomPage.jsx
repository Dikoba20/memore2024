import { useEffect, useState } from "react";
import "./RoomPage.css";
import { RevealImage, CountUp } from "./animations/Effects";

const roomsData = [
  {
    match: ["planète", "planete", "environnement"],
    number: "01",
    icon: "🌍",
    // CORRECTION : "planet" (classe du globe de l'accueil dans App.css) renommé
    theme: "environment",
    eyebrow: "NOTRE MAISON COMMUNE",
    title: "Planète et environnement",
    introduction:
      "La Terre est notre seule maison connue. Depuis des décennies, les activités humaines transforment profondément son équilibre. Pourtant, partout dans le monde, des scientifiques, des ingénieurs, des citoyens et des associations imaginent des solutions pour protéger les ressources naturelles et construire un avenir plus durable.",
    description:
      "Explorez les grandes transformations environnementales, les inventions écologiques et les initiatives qui peuvent changer notre manière de vivre.",
    period: "2006 — 2046",
    discoveries: [
      {
        year: "2015",
        category: "ENVIRONNEMENT",
        title: "L'Accord de Paris sur le climat",
        image:
          "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=85",
        short:
          "Un accord international historique pour limiter le réchauffement climatique.",
        description:
          "Le changement climatique est devenu l'un des plus grands défis de notre époque. La hausse des températures, la fonte des glaciers, les sécheresses et les phénomènes météorologiques extrêmes menacent les populations et les écosystèmes. Face à cette situation, les pays ont décidé de renforcer leur coopération.",
        details:
          "Adopté en décembre 2015 lors de la COP21, l'Accord de Paris rassemble presque tous les pays du monde autour d'un objectif commun : maintenir l'augmentation de la température mondiale bien en dessous de 2 °C par rapport aux niveaux préindustriels et poursuivre les efforts pour la limiter à 1,5 °C. Chaque pays présente ses engagements climatiques et doit les renforcer progressivement.",
        impact:
          "Cet accord a renforcé la coopération internationale et encouragé le développement des énergies renouvelables, des politiques de réduction des émissions et des stratégies d'adaptation. Il rappelle que la protection de la planète nécessite une action collective.",
        future:
          "En 2046, des villes pourraient être beaucoup mieux adaptées aux fortes chaleurs, aux inondations et aux pénuries d'eau grâce à des infrastructures intelligentes et à une coopération internationale renforcée.",
        source: "https://unfccc.int/process-and-meetings/the-paris-agreement"
      },
      {
        year: "2021",
        category: "OBSERVATION DE LA TERRE",
        title: "Landsat 9 : observer notre planète",
        image:
          "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?auto=format&fit=crop&w=1200&q=85",
        short:
          "Un satellite qui observe les changements de la surface terrestre.",
        description:
          "Pour protéger la planète, il faut d'abord comprendre ce qui lui arrive. Les satellites d'observation permettent de suivre les forêts, les océans, les terres agricoles, les zones urbaines et les régions touchées par les catastrophes naturelles.",
        details:
          "Landsat 9 a été lancé le 27 septembre 2021 dans le cadre du programme Landsat de la NASA et de l'US Geological Survey. Il collecte des images et des mesures de la surface terrestre. Associées aux données des satellites précédents, ces observations permettent de comparer l'évolution des paysages sur plusieurs décennies.",
        impact:
          "Les données Landsat sont utilisées pour surveiller la déforestation, les changements dans les cultures, l'évolution des villes, les ressources en eau et les conséquences de certaines catastrophes. Elles aident les chercheurs et les décideurs à prendre des décisions fondées sur des observations.",
        future:
          "En 2046, l'observation satellitaire pourrait permettre de détecter plus rapidement certaines menaces environnementales et d'aider les communautés à mieux gérer leurs ressources naturelles.",
        source: "https://landsat.gsfc.nasa.gov/"
      },
      {
        year: "2006 — 2026",
        category: "ÉNERGIE PROPRE",
        title: "La révolution des énergies renouvelables",
        image:
          "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=85",
        short:
          "Le soleil, le vent et l'eau deviennent des sources essentielles d'énergie.",
        description:
          "Pendant longtemps, la production d'électricité a fortement dépendu du charbon, du pétrole et du gaz. Ces ressources ont permis le développement industriel, mais leur utilisation produit également des gaz à effet de serre et contribue au changement climatique.",
        details:
          "Au cours des vingt dernières années, les technologies solaires et éoliennes ont beaucoup progressé. Les panneaux photovoltaïques convertissent la lumière du soleil en électricité, tandis que les éoliennes utilisent la force du vent. Les progrès du stockage par batteries et des réseaux électriques facilitent progressivement leur intégration.",
        impact:
          "Ces technologies offrent la possibilité de produire de l'électricité avec moins d'émissions pendant leur fonctionnement. Elles peuvent également améliorer l'accès à l'énergie dans les régions éloignées, notamment grâce aux installations solaires autonomes.",
        future:
          "En 2046, des bâtiments pourraient produire une grande partie de leur propre énergie et des réseaux intelligents pourraient mieux répartir l'électricité selon les besoins.",
        source: "https://www.iea.org/topics/renewables"
      },
      {
        year: "2020 — 2026",
        category: "BIODIVERSITÉ",
        title: "Protéger la vie sauvage",
        image:
          "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1200&q=85",
        short:
          "Des outils scientifiques et citoyens pour mieux protéger les espèces.",
        description:
          "Les forêts, les océans, les déserts et les zones humides abritent une immense diversité d'espèces. Mais la destruction des habitats, la pollution, le changement climatique et certaines activités humaines mettent de nombreuses espèces en danger.",
        details:
          "Les chercheurs utilisent aujourd'hui des pièges photographiques, des drones, des balises GPS, l'analyse de l'ADN environnemental et des images satellites pour mieux observer les animaux et leurs habitats. Ces outils permettent de suivre les déplacements d'espèces, de repérer certaines menaces et de mieux comprendre les écosystèmes.",
        impact:
          "La collecte de données permet de mieux orienter les programmes de conservation et de sensibiliser les populations. La protection de la biodiversité dépend toutefois aussi des lois, des communautés locales et de la préservation des habitats.",
        future:
          "En 2046, des systèmes de surveillance environnementale pourraient aider les équipes de conservation à repérer plus rapidement les dangers et à protéger davantage d'espèces.",
        source: "https://www.worldwildlife.org/"
      }
    ],
    factTitle: "Une planète, une responsabilité",
    fact:
      "L'environnement ne concerne pas uniquement les scientifiques ou les gouvernements. L'accès à l'eau, la qualité de l'air, l'agriculture, l'énergie et la biodiversité influencent directement la vie quotidienne de chaque être humain.",
    futureTitle: "Et si nous pouvions reconstruire notre relation avec la Terre ?",
    futureText:
      "Imaginez des villes où les bâtiments produisent leur énergie, où les transports polluent moins et où les espaces naturels sont protégés. Ce futur n'est pas garanti : il dépend des décisions et des innovations que nous développons aujourd'hui."
  },
  {
    match: ["santé", "sante", "médecine", "medecine"],
    number: "02",
    icon: "🧬",
    theme: "health",
    eyebrow: "LA SCIENCE AU SERVICE DE LA VIE",
    title: "Santé et médecine",
    introduction:
      "La médecine a profondément évolué grâce à la recherche scientifique, aux nouvelles technologies et à la coopération internationale. Des vaccins innovants aux opérations assistées par robot, les progrès médicaux ouvrent de nouvelles possibilités pour prévenir les maladies, améliorer les diagnostics et accompagner les patients.",
    description:
      "Découvrez comment les chercheurs et les professionnels de santé repoussent les limites de la médecine et imaginent les soins de demain.",
    period: "2006 — 2046",
    discoveries: [
      {
        year: "2020",
        category: "VACCINATION",
        title: "La technologie des vaccins à ARN messager",
        image:
          "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85",
        short:
          "Une technologie qui a joué un rôle majeur pendant la pandémie de COVID-19.",
        description:
          "La recherche sur l'ARN messager ne date pas de la pandémie. Pendant plusieurs décennies, des équipes scientifiques ont travaillé pour comprendre comment utiliser cette molécule afin de transmettre des instructions temporaires aux cellules.",
        details:
          "En 2020, des vaccins contre la COVID-19 utilisant la technologie de l'ARN messager ont été développés et autorisés dans plusieurs pays. Ces vaccins fournissent aux cellules une instruction temporaire leur permettant de produire une protéine ciblée. Le système immunitaire apprend alors à reconnaître cette protéine et à réagir contre elle.",
        impact:
          "Cette réussite a démontré la capacité de la recherche à accélérer le développement de certaines solutions médicales en situation d'urgence. La technologie fait également l'objet de recherches pour d'autres maladies, notamment certains cancers et infections.",
        future:
          "En 2046, des traitements fondés sur des technologies de programmation biologique pourraient être davantage personnalisés. Leur développement dépendra des résultats scientifiques, de la sécurité et de l'accès aux soins.",
        source: "https://www.who.int/"
      },
      {
        year: "2010 — 2026",
        category: "CHIRURGIE",
        title: "Les robots au bloc opératoire",
        image:
          "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=1200&q=85",
        short:
          "Des systèmes robotisés aident les chirurgiens à réaliser des gestes très précis.",
        description:
          "Une opération chirurgicale demande une grande précision, une concentration importante et une excellente coordination. Dans certaines interventions, les médecins peuvent désormais utiliser des systèmes robotisés pour contrôler des instruments avec une grande finesse.",
        details:
          "Les systèmes de chirurgie assistée par robot permettent au chirurgien de commander des instruments depuis une console. Une caméra peut offrir une vision agrandie de la zone opérée et les instruments peuvent faciliter certains mouvements délicats. Le robot ne prend pas seul les décisions : le chirurgien reste responsable de l'intervention.",
        impact:
          "Dans certaines spécialités, cette assistance peut permettre des gestes plus précis et des incisions plus petites. Les bénéfices dépendent toutefois du type d'opération, de l'expérience de l'équipe et de la situation du patient.",
        future:
          "En 2046, les systèmes chirurgicaux pourraient offrir une assistance encore plus avancée, avec une meilleure visualisation et des outils d'aide à la décision, tout en gardant le médecin au centre des soins.",
        source: "https://www.fda.gov/medical-devices/surgery-devices"
      },
      {
        year: "2010 — 2026",
        category: "IMAGERIE MÉDICALE",
        title: "L'intelligence artificielle pour aider au diagnostic",
        image:
          "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=85",
        short:
          "Des algorithmes aident les professionnels à analyser certaines images médicales.",
        description:
          "Un examen médical peut produire des centaines d'images qu'un spécialiste doit analyser avec attention. Certaines anomalies sont difficiles à repérer et l'interprétation demande une grande expérience.",
        details:
          "Les systèmes d'intelligence artificielle peuvent être entraînés sur de grandes collections d'images médicales pour reconnaître des motifs associés à certaines maladies. Ils sont étudiés ou utilisés comme outils d'aide dans plusieurs domaines, notamment la radiologie, l'ophtalmologie et l'analyse de certaines pathologies.",
        impact:
          "Ces outils peuvent aider à signaler des zones à examiner, à organiser les priorités ou à soutenir l'analyse médicale. Ils ne remplacent pas le diagnostic du professionnel de santé et doivent être évalués pour leur fiabilité, leurs biais et leur sécurité.",
        future:
          "En 2046, les médecins pourraient disposer d'assistants numériques plus performants pour comparer les examens, détecter certaines anomalies et mieux adapter les traitements à chaque patient.",
        source: "https://www.who.int/health-topics/digital-health"
      },
      {
        year: "2010 — 2026",
        category: "GÉNÉTIQUE",
        title: "CRISPR : modifier l'ADN avec précision",
        image:
          "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&q=85",
        short:
          "Une méthode de modification génétique qui transforme la recherche biomédicale.",
        description:
          "L'ADN contient une grande partie des informations nécessaires au fonctionnement des organismes vivants. Certaines maladies sont liées à des modifications dans ces informations génétiques. Les scientifiques cherchent donc des méthodes pour étudier et, dans certains cas, corriger ces anomalies.",
        details:
          "CRISPR-Cas9 est un outil d'édition génétique qui permet de cibler des régions précises de l'ADN. Depuis sa mise au point comme outil de laboratoire, il a ouvert de nombreuses pistes de recherche. En 2023, une thérapie fondée sur CRISPR a été autorisée au Royaume-Uni pour traiter certaines personnes atteintes de drépanocytose et de bêta-thalassémie ; d'autres autorisations ont suivi dans différents pays.",
        impact:
          "Cette technologie a fait progresser la recherche sur les maladies génétiques et ouvre la voie à certains traitements. Elle soulève également des questions importantes concernant la sécurité, l'éthique et les limites de la modification génétique.",
        future:
          "En 2046, certaines maladies génétiques pourraient bénéficier de traitements plus ciblés, si les recherches confirment leur efficacité et si ces traitements deviennent accessibles.",
        source: "https://www.genome.gov/about-genomics/policy-issues/Genome-Editing"
      }
    ],
    factTitle: "Soigner, c'est aussi comprendre",
    fact:
      "Les progrès médicaux ne reposent pas uniquement sur les machines. Ils dépendent aussi des médecins, des infirmiers, des chercheurs, des patients, des infrastructures et de la possibilité pour chacun d'accéder à des soins de qualité.",
    futureTitle: "La médecine de demain sera-t-elle personnalisée ?",
    futureText:
      "Imaginez un monde où les médecins disposent d'informations plus précises sur chaque patient, où certains traitements sont adaptés à son profil biologique et où les technologies permettent de mieux suivre sa santé. Ce futur devra toujours respecter la dignité et la vie privée des personnes."
  },
  {
    match: ["intelligence artificielle", "technologie"],
    number: "03",
    icon: "🤖",
    theme: "technology",
    eyebrow: "L'HUMANITÉ ET LES MACHINES",
    title: "Intelligence artificielle et technologie",
    introduction:
      "Les technologies transforment notre façon de communiquer, de travailler, d'apprendre et de comprendre le monde. Des robots capables d'effectuer des tâches complexes aux ordinateurs quantiques en développement, les innovations actuelles ouvrent des perspectives qui semblaient autrefois appartenir à la science-fiction.",
    description:
      "Entrez dans un univers où les machines apprennent, les robots interagissent avec leur environnement et les chercheurs explorent de nouvelles formes de calcul.",
    period: "2006 — 2046",
    discoveries: [
      {
        year: "2020 — 2026",
        category: "ROBOTIQUE",
        title: "Les robots humanoïdes",
        image:
          "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=85",
        short:
          "Des robots conçus pour se déplacer et interagir dans des environnements humains.",
        description:
          "Depuis longtemps, les ingénieurs rêvent de construire des machines capables d'aider les êtres humains dans leur vie quotidienne. Les robots industriels sont déjà présents dans les usines, mais une nouvelle génération de robots cherche à évoluer dans des espaces conçus pour les humains.",
        details:
          "Les robots humanoïdes possèdent généralement un corps inspiré de celui de l'être humain : une tête, un torse, des bras et parfois des jambes. Ils combinent des capteurs, des moteurs, des systèmes de perception et des logiciels de contrôle. Les progrès de l'intelligence artificielle permettent à certains prototypes de mieux reconnaître leur environnement et d'exécuter des tâches variées.",
        impact:
          "Ces robots sont étudiés pour assister certaines activités industrielles, logistiques ou répétitives. Ils doivent cependant surmonter de nombreux défis : coût, autonomie énergétique, sécurité, équilibre et capacité à agir de manière fiable dans des situations imprévues.",
        future:
          "En 2046, des robots pourraient aider davantage dans les entrepôts, les établissements de soins ou certains environnements dangereux. Leur place dans la société dépendra de leur utilité réelle et de la manière dont les humains choisiront de les intégrer.",
        source: "https://www.nist.gov/"
      },
      {
        year: "2010 — 2026",
        category: "INTERFACES CERVEAU-MACHINE",
        title: "Relier le cerveau aux machines",
        image:
          "https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=1200&q=85",
        short:
          "Les interfaces neuronales ouvrent de nouvelles possibilités pour certaines personnes paralysées.",
        description:
          "Le cerveau communique avec le corps grâce à des signaux électriques. Les chercheurs étudient comment mesurer certains de ces signaux et les traduire en commandes pour un ordinateur ou un appareil externe.",
        details:
          "Les interfaces cerveau-machine, aussi appelées interfaces cerveau-ordinateur, enregistrent une activité cérébrale à l'aide de capteurs placés sur le cuir chevelu ou d'électrodes implantées selon les dispositifs. Des algorithmes analysent ensuite ces signaux pour permettre certaines interactions, comme déplacer un curseur ou contrôler un appareil dans des conditions expérimentales ou médicales.",
        impact:
          "Ces recherches pourraient aider certaines personnes souffrant de paralysie ou de troubles moteurs à communiquer et à contrôler des dispositifs. Elles soulèvent aussi des questions essentielles sur la sécurité des données neuronales, le consentement et la protection de la vie privée.",
        future:
          "En 2046, ces interfaces pourraient devenir plus performantes et plus accessibles dans certaines applications médicales. Leur développement devra respecter des règles strictes de sécurité et d'éthique.",
        source: "https://www.nih.gov/"
      },
      {
        year: "2010 — 2026",
        category: "INFORMATIQUE QUANTIQUE",
        title: "L'informatique quantique",
        image:
          "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1200&q=85",
        short:
          "Une nouvelle approche du calcul qui exploite les propriétés de la physique quantique.",
        description:
          "Les ordinateurs classiques utilisent des bits qui représentent des valeurs 0 ou 1. L'informatique quantique explore une autre manière de traiter l'information, en s'appuyant sur des phénomènes physiques à l'échelle des particules.",
        details:
          "Les ordinateurs quantiques utilisent des qubits. Grâce à des propriétés comme la superposition et l'intrication, certains algorithmes quantiques pourraient résoudre des problèmes particuliers plus efficacement que les méthodes classiques. Toutefois, les qubits sont fragiles et les machines actuelles doivent encore relever d'importants défis de stabilité, de correction d'erreurs et de mise à l'échelle.",
        impact:
          "Cette technologie pourrait contribuer à certaines recherches en chimie, en science des matériaux, en optimisation ou en cryptographie. Elle ne remplace pas les ordinateurs classiques et ne rend pas tous les calculs plus rapides.",
        future:
          "En 2046, des ordinateurs quantiques corrigés des erreurs pourraient peut-être résoudre des problèmes scientifiques aujourd'hui difficiles. Cette perspective reste liée aux progrès de la recherche.",
        source: "https://quantum.gov/"
      },
      {
        year: "2010 — 2026",
        category: "TRANSPORT INTELLIGENT",
        title: "Les véhicules autonomes",
        image:
          "https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=1200&q=85",
        short:
          "Des véhicules capables de percevoir leur environnement et d'assister la conduite.",
        description:
          "Conduire demande de nombreuses décisions rapides : observer la route, identifier les obstacles, respecter les panneaux et anticiper les mouvements des autres usagers. Les véhicules autonomes cherchent à automatiser une partie ou la totalité de ces tâches selon leur niveau d'autonomie.",
        details:
          "Ces véhicules utilisent des caméras, des radars, parfois des lidars, des cartes numériques et des logiciels capables d'analyser leur environnement. Ils doivent détecter les piétons, les autres voitures, les panneaux et les changements de circulation. Les niveaux d'automatisation varient : certaines fonctions assistent simplement le conducteur, tandis que d'autres prototypes réalisent davantage de tâches sans intervention humaine dans des conditions limitées.",
        impact:
          "Ces technologies pourraient améliorer certains déplacements et aider des personnes ayant des difficultés à conduire. Elles doivent toutefois démontrer leur sécurité dans des situations complexes et respecter les règles de circulation.",
        future:
          "En 2046, certains transports pourraient être davantage automatisés, notamment dans des zones bien équipées. Les routes, les lois et les comportements humains devront évoluer avec ces technologies.",
        source: "https://www.nhtsa.gov/vehicle-safety/automated-vehicles-safety"
      }
    ],
    factTitle: "La technologie n'est pas une fin en soi",
    fact:
      "Une invention n'est réellement utile que lorsqu'elle répond à un besoin humain. Les technologies doivent être évaluées selon leur sécurité, leur accessibilité, leur impact sur la société et leur respect des droits fondamentaux.",
    futureTitle: "Et si les machines devenaient nos partenaires ?",
    futureText:
      "Imaginez des robots qui assistent les personnes âgées, des interfaces qui facilitent la communication et des ordinateurs capables d'aider les scientifiques à résoudre des problèmes complexes. Ce sont des pistes possibles, pas des certitudes : l'avenir dépendra de nos choix."
  },
  {
    match: ["espace", "exploration"],
    number: "04",
    icon: "🚀",
    theme: "space",
    eyebrow: "AU-DELÀ DE NOTRE MONDE",
    title: "Espace et exploration",
    introduction:
      "Depuis que l'être humain observe les étoiles, il cherche à comprendre sa place dans l'Univers. Aujourd'hui, les sondes spatiales, les télescopes et les robots explorateurs nous permettent d'observer des mondes lointains et d'étudier des phénomènes qui dépassent notre imagination.",
    description:
      "Partez à la découverte de Mars, des galaxies lointaines et des missions qui repoussent les frontières de la connaissance humaine.",
    period: "2006 — 2046",
    discoveries: [
      {
        year: "2021",
        category: "EXPLORATION MARTIENNE",
        title: "Perseverance : un robot sur Mars",
        image:
          "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=1200&q=85",
        short:
          "Un rover envoyé sur Mars pour étudier le passé de la planète rouge.",
        description:
          "Mars est l'une des planètes les plus étudiées du système solaire. Les scientifiques veulent comprendre si elle a autrefois possédé des conditions favorables à la vie. Pour répondre à cette question, ils envoient des robots capables d'explorer sa surface sans exposer directement des astronautes aux dangers de l'environnement martien.",
        details:
          "Le rover Perseverance de la NASA a atterri sur Mars le 18 février 2021, dans le cratère Jezero. Il analyse les roches, étudie la géologie et collecte des échantillons qui pourront être étudiés plus tard sur Terre. Il transporte également l'expérience Ingenuity, le petit hélicoptère qui a réalisé les premiers vols motorisés et contrôlés sur une autre planète.",
        impact:
          "La mission apporte de nouvelles informations sur l'histoire de Mars, son ancienne présence d'eau et les conditions qui ont pu exister à sa surface. Elle teste aussi des technologies utiles pour les futures explorations.",
        future:
          "En 2046, de nouvelles missions pourraient avoir rapporté des échantillons martiens et approfondi notre compréhension de la planète. L'exploration humaine de Mars reste un défi scientifique et technique majeur.",
        source: "https://science.nasa.gov/mission/mars-2020-perseverance/"
      },
      {
        year: "2021 — 2022",
        category: "ASTRONOMIE",
        title: "Le télescope spatial James Webb",
        image:
          "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1200&q=85",
        short:
          "Un observatoire spatial qui révèle des détails extraordinaires de l'Univers.",
        description:
          "Depuis toujours, l'humanité cherche à comprendre ses origines et à découvrir ce qui se cache au-delà de notre planète. Les télescopes ont progressivement permis d'observer des étoiles, des galaxies et des phénomènes invisibles à l'œil nu.",
        details:
          "Lancé le 25 décembre 2021, le télescope James Webb a commencé ses observations scientifiques en 2022. Il observe principalement dans l'infrarouge, ce qui lui permet d'étudier des galaxies lointaines, la formation des étoiles et l'atmosphère de certaines exoplanètes. Son grand miroir et ses instruments sensibles en font un observatoire exceptionnel.",
        impact:
          "James Webb a déjà fourni des observations importantes sur les galaxies anciennes, les régions de formation d'étoiles et les atmosphères planétaires. Ses données aident les scientifiques à mieux comprendre l'évolution de l'Univers.",
        future:
          "En 2046, de nouveaux observatoires pourraient compléter les découvertes de James Webb et nous aider à mieux comprendre les mondes situés au-delà du système solaire.",
        source: "https://science.nasa.gov/mission/webb/"
      },
      {
        year: "2022",
        category: "DÉFENSE PLANÉTAIRE",
        title: "DART : dévier un astéroïde",
        image:
          "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=85",
        short:
          "Une mission qui a démontré qu'il était possible de modifier l'orbite d'un petit astéroïde.",
        description:
          "La Terre voyage dans un système solaire où de nombreux astéroïdes circulent autour du Soleil. La plupart ne représentent aucun danger, mais certains objets proches de la Terre sont surveillés par les astronomes.",
        details:
          "En septembre 2022, la mission DART de la NASA a volontairement percuté Dimorphos, un petit astéroïde qui accompagne Didymos. L'impact a modifié la période orbitale de Dimorphos autour de son compagnon. C'était la première démonstration à grande échelle d'une technique de déviation d'astéroïde par impact cinétique.",
        impact:
          "Cette expérience a montré qu'une intervention humaine pouvait modifier le mouvement d'un astéroïde. Elle constitue une étape importante dans la préparation de méthodes de défense planétaire, même si chaque menace éventuelle demanderait une étude spécifique.",
        future:
          "En 2046, les systèmes de détection et les missions de défense planétaire pourraient être plus avancés, afin de mieux anticiper les risques liés aux objets proches de la Terre.",
        source: "https://science.nasa.gov/mission/dart/"
      },
      {
        year: "2022 — 2026",
        category: "RETOUR VERS LA LUNE",
        title: "Le programme Artemis",
        image:
          "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=85",
        short:
          "Un programme international visant à préparer le retour des humains sur la Lune.",
        description:
          "Plus de cinquante ans après les premiers pas humains sur la Lune, les agences spatiales préparent une nouvelle période d'exploration lunaire. L'objectif est de développer des technologies, des systèmes de transport et des infrastructures pour des missions de longue durée.",
        details:
          "Le programme Artemis de la NASA, mené avec des partenaires internationaux et commerciaux, vise à permettre le retour d'astronautes sur la Lune et à développer une présence humaine durable. La mission Artemis I, réalisée en 2022 sans équipage, a testé le système de lancement Space Launch System et le vaisseau Orion autour de la Lune.",
        impact:
          "Ces missions permettent de tester des technologies pour l'exploration lointaine, d'étudier la surface lunaire et de renforcer la coopération entre plusieurs acteurs du secteur spatial.",
        future:
          "En 2046, des installations scientifiques lunaires pourraient être envisagées ou développées, si les défis techniques, économiques et humains sont surmontés.",
        source: "https://www.nasa.gov/humans-in-space/artemis/"
      }
    ],
    factTitle: "L'espace nous aide à comprendre la Terre",
    fact:
      "Les missions spatiales ne servent pas uniquement à explorer d'autres planètes. Les satellites jouent aussi un rôle essentiel dans les télécommunications, la météorologie, l'observation des océans, la prévention des catastrophes et l'étude du changement climatique.",
    futureTitle: "L'humanité deviendra-t-elle une espèce multiplanétaire ?",
    futureText:
      "Peut-être que les générations futures construiront des laboratoires sur la Lune ou prépareront des voyages plus lointains. Mais l'exploration spatiale ne doit pas nous faire oublier notre planète : elle reste notre premier foyer."
  },
  {
    match: ["héros", "heros", "invisible", "initiative", "humain"],
    number: "05",
    icon: "🤝",
    theme: "heroes",
    eyebrow: "CEUX QUI CHANGENT LE MONDE",
    title: "Les héros invisibles",
    introduction:
      "L'histoire de l'humanité ne se construit pas uniquement grâce aux grandes inventions ou aux personnages célèbres. Chaque jour, des personnes ordinaires accomplissent des actions extraordinaires : elles soignent, enseignent, protègent, transmettent des connaissances et aident leurs communautés à avancer.",
    description:
      "Découvrez les femmes et les hommes qui transforment le monde par leur courage, leur solidarité, leur créativité et leur engagement.",
    period: "2006 — 2046",
    discoveries: [
      {
        year: "CHAQUE JOUR",
        category: "SOLIDARITÉ",
        title: "Les bénévoles et les humanitaires",
        image:
          "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=85",
        short:
          "Des personnes qui donnent de leur temps pour soutenir les populations.",
        description:
          "Dans de nombreuses régions du monde, des personnes consacrent une partie de leur vie à aider les autres. Certaines interviennent après des catastrophes, d'autres accompagnent les personnes vulnérables ou participent à des programmes de santé, d'éducation et d'aide alimentaire.",
        details:
          "Les bénévoles, les associations et les organisations humanitaires interviennent dans des situations très différentes. Ils peuvent distribuer de l'eau et de la nourriture, accompagner des familles déplacées, soutenir des enfants ou participer à la reconstruction après une crise. Leur travail repose souvent sur la coopération et l'engagement collectif.",
        impact:
          "Leur action peut apporter une aide immédiate, renforcer les liens entre les habitants et contribuer à la résilience des communautés. Leur rôle rappelle que la solidarité est une force essentielle dans les moments difficiles.",
        future:
          "En 2046, les réseaux de solidarité pourraient utiliser davantage les technologies pour coordonner les secours et identifier rapidement les besoins, sans perdre la dimension humaine de l'entraide.",
        source: "https://www.unv.org/"
      },
      {
        year: "2006 — 2026",
        category: "ÉGALITÉ",
        title: "Les femmes qui font avancer la science",
        image:
          "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=85",
        short:
          "Des chercheuses contribuent aux grandes découvertes scientifiques.",
        description:
          "Pendant longtemps, les femmes ont rencontré de nombreux obstacles pour accéder aux études, aux laboratoires et aux responsabilités scientifiques. Malgré ces difficultés, elles ont contribué à des découvertes majeures dans toutes les disciplines.",
        details:
          "Aujourd'hui, des chercheuses travaillent dans la médecine, l'informatique, l'astronomie, les mathématiques, l'ingénierie et les sciences de l'environnement. Leurs travaux contribuent à faire progresser la connaissance et à résoudre des problèmes concrets. De nombreuses initiatives cherchent également à encourager les jeunes filles à choisir des carrières scientifiques.",
        impact:
          "La diversité des parcours et des expériences enrichit la recherche. Permettre à davantage de femmes d'accéder aux sciences représente aussi une opportunité pour les sociétés de mobiliser tous leurs talents.",
        future:
          "En 2046, nous pouvons imaginer des laboratoires où les filles et les garçons auront les mêmes possibilités de devenir chercheurs, ingénieurs, inventeurs et responsables scientifiques.",
        source: "https://www.unesco.org/en/gender-equality/science"
      },
      {
        year: "CHAQUE JOUR",
        category: "ÉDUCATION",
        title: "Les enseignants qui construisent l'avenir",
        image:
          "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85",
        short:
          "Transmettre le savoir, c'est donner aux générations futures les moyens d'agir.",
        description:
          "Derrière chaque médecin, ingénieur, artiste ou entrepreneur se trouve souvent une personne qui lui a transmis un savoir ou lui a donné confiance. Les enseignants jouent un rôle fondamental dans la construction des sociétés.",
        details:
          "Dans les écoles, les universités et les centres de formation, les enseignants accompagnent les élèves dans l'apprentissage des connaissances et le développement de leur esprit critique. Ils doivent aussi s'adapter aux changements technologiques, aux nouvelles méthodes pédagogiques et aux besoins des apprenants.",
        impact:
          "L'éducation permet de développer les compétences, de mieux comprendre le monde et de participer à la vie sociale et économique. Un enseignement de qualité peut ouvrir des possibilités à des personnes qui n'en avaient pas auparavant.",
        future:
          "En 2046, les outils numériques pourraient rendre certains apprentissages plus accessibles et personnalisés, mais la relation humaine entre l'enseignant et l'élève restera essentielle.",
        source: "https://www.unesco.org/en/education"
      },
      {
        year: "2006 — 2026",
        category: "INNOVATION SOCIALE",
        title: "Les citoyens qui inventent des solutions",
        image:
          "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85",
        short:
          "Des initiatives locales répondent à des problèmes concrets.",
        description:
          "Toutes les innovations ne naissent pas dans les grandes entreprises ou les laboratoires. Dans les quartiers, les villages et les associations, des citoyens imaginent des solutions adaptées aux réalités de leur communauté.",
        details:
          "Ces initiatives peuvent prendre différentes formes : projets de recyclage, jardins collectifs, coopératives, programmes d'alphabétisation, plateformes d'entraide ou petites entreprises sociales. Elles partent souvent d'un problème local et s'appuient sur les compétences et les ressources disponibles.",
        impact:
          "Les initiatives citoyennes peuvent améliorer le quotidien, créer des emplois, renforcer la confiance et encourager la participation. Elles montrent que chacun peut contribuer au changement, même à petite échelle.",
        future:
          "En 2046, les communautés pourraient collaborer à l'échelle mondiale pour partager leurs idées et adapter les solutions qui fonctionnent à leurs propres réalités.",
        source: "https://www.un.org/en/observances"
      }
    ],
    factTitle: "Les grands changements commencent parfois par une personne",
    fact:
      "Un geste de solidarité, une idée partagée, une leçon donnée ou une initiative locale peuvent avoir des conséquences durables. Le progrès humain ne se mesure pas seulement à la puissance des machines, mais aussi à notre capacité à prendre soin les uns des autres.",
    futureTitle: "Et si le prochain héros était vous ?",
    futureText:
      "En 2046, le monde aura besoin de scientifiques, d'enseignants, de créateurs et de citoyens engagés. Mais il aura surtout besoin de personnes capables de transformer une bonne idée en action utile pour les autres."
  }
];

function findRoom(roomTitle = "") {
  const normalizedTitle = roomTitle.toLowerCase();

  return (
    roomsData.find((item) =>
      item.match.some((word) => normalizedTitle.includes(word))
    ) || roomsData[0]
  );
}

function RoomPage({ room, onBack }) {
  const [expandedCard, setExpandedCard] = useState(null);
  const [visitorIdea, setVisitorIdea] = useState("");
  const [ideaSent, setIdeaSent] = useState(false);

  const roomTitle = room?.title || "Planète et environnement";
  const currentRoom = findRoom(roomTitle);

  useEffect(() => {
    setExpandedCard(null);
    setVisitorIdea("");
    setIdeaSent(false);
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [roomTitle]);

  const toggleCard = (index) => {
    setExpandedCard(expandedCard === index ? null : index);
  };

  const submitIdea = (event) => {
    event.preventDefault();

    if (visitorIdea.trim().length < 10) {
      return;
    }

    setIdeaSent(true);
  };

  return (
    <main className={`room-page ${currentRoom.theme}`}>
      <header className="room-navbar">
        <button className="back-button" onClick={onBack} type="button">
          <span>←</span> Retour au musée
        </button>

        <a href="/" className="room-logo">
          MÉMOIRE<span>2046</span>
        </a>

        <div className="room-nav-label">MUSÉE DU FUTUR</div>
      </header>

      <section className="room-hero">
        <div className="room-hero-background"></div>
        <div className="room-hero-orbit room-orbit-one"></div>
        <div className="room-hero-orbit room-orbit-two"></div>

        <div className="room-hero-content">
          <span className="room-eyebrow">{currentRoom.eyebrow}</span>

          <div className="room-number">SALLE {currentRoom.number}</div>

          <div className="room-main-icon">{currentRoom.icon}</div>

          <h1 aria-label={currentRoom.title}>
            {currentRoom.title.split(" ").map((word, i) => (
              <span key={`${word}-${i}`} aria-hidden="true">
                <span className="word">
                  <span
                    className="word-inner"
                    style={{ animationDelay: `${0.35 + i * 0.08}s` }}
                  >
                    {word}
                  </span>
                </span>{" "}
              </span>
            ))}
          </h1>

          <p className="room-hero-description">{currentRoom.description}</p>

          <span className="room-period">{currentRoom.period}</span>
        </div>

        <div className="hero-scroll">
          <span></span>
          EXPLORER LA SALLE
        </div>
      </section>

      <section className="room-introduction reveal">
        <div className="room-section-label">BIENVENUE DANS CET UNIVERS</div>

        <h2>
          Comprendre le monde.
          <span> Imaginer demain.</span>
        </h2>

        <p>{currentRoom.introduction}</p>
      </section>

      <section className="discoveries-section">
        <div className="discoveries-heading reveal">
          <div>
            <span className="room-section-label">EXPOSITION PERMANENTE</span>
            <h2>Les grandes découvertes</h2>
            <p>
              Explorez les innovations, les histoires et les événements
              qui ont marqué notre époque.
            </p>
          </div>

          <div className="discovery-counter">
            <strong>
              {String(currentRoom.discoveries.length).padStart(2, "0")}
            </strong>
            <span>DÉCOUVERTES</span>
          </div>
        </div>

        <div className="discoveries-grid">
          {currentRoom.discoveries.map((discovery, index) => (
            <article
              className={`discovery-card reveal-media ${
                expandedCard === index ? "expanded" : ""
              }`}
              style={{ "--i": index % 2 }}
              key={`${currentRoom.number}-${discovery.title}`}
            >
              <div className="discovery-image">
                <RevealImage src={discovery.image} alt={discovery.title} />

                <span className="discovery-year">{discovery.year}</span>

                <span className="image-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="discovery-content">
                <span className="discovery-category">
                  {discovery.category}
                </span>

                <h3>{discovery.title}</h3>

                <p className="discovery-short">{discovery.short}</p>

                <button
                  type="button"
                  className="discover-button"
                  onClick={() => toggleCard(index)}
                  aria-expanded={expandedCard === index}
                >
                  {expandedCard === index
                    ? "Fermer la découverte"
                    : "Explorer cette découverte"}

                  <span>{expandedCard === index ? "−" : "↗"}</span>
                </button>

                {expandedCard === index && (
                  <div className="discovery-details">
                    <div className="detail-block">
                      <h4>01 — Le contexte</h4>
                      <p>{discovery.description}</p>
                    </div>

                    <div className="detail-block">
                      <h4>02 — La découverte</h4>
                      <p>{discovery.details}</p>
                    </div>

                    <div className="detail-block">
                      <h4>03 — Son impact sur le monde</h4>
                      <p>{discovery.impact}</p>
                    </div>

                    <div className="future-detail">
                      <span>VISION 2046</span>
                      <p>{discovery.future}</p>
                    </div>

                    <a
                      className="source-link"
                      href={discovery.source}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Consulter la source officielle ↗
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {currentRoom.theme === "space" && (
        <section className="video-experience reveal">
          <div className="room-section-label">EXPÉRIENCE IMMERSIVE</div>

          <h2>Vivez l'arrivée sur Mars</h2>

          <p>
            Le 18 février 2021, le rover Perseverance a réussi son
            atterrissage sur Mars. Regardez les images de cette mission
            historique présentées par la NASA.
          </p>

          <div className="video-container">
            <iframe
              src="https://www.youtube.com/embed/GUqsH5y1j1M"
              title="Atterrissage du rover Perseverance sur Mars - NASA"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>

          <a
            className="source-link"
            href="https://science.nasa.gov/resource/watch-nasas-perseverance-rover-land/"
            target="_blank"
            rel="noreferrer"
          >
            Voir la ressource de la NASA ↗
          </a>
        </section>
      )}

      <section className="room-fact-section">
        <div className="fact-visual">
          <div className="fact-orbit">
            <span>{currentRoom.icon}</span>
          </div>
          <div className="fact-particle particle-one"></div>
          <div className="fact-particle particle-two"></div>
          <div className="fact-particle particle-three"></div>
        </div>

        <div className="fact-content reveal">
          <span className="room-section-label">LE SAVIEZ-VOUS ?</span>

          <h2>{currentRoom.factTitle}</h2>

          <p>{currentRoom.fact}</p>
        </div>
      </section>

      <section className="future-section reveal">
        <div className="future-glow"></div>

        <span className="room-section-label">PROJECTION VERS 2046</span>

        <h2>{currentRoom.futureTitle}</h2>

        <p>{currentRoom.futureText}</p>

        <div className="future-year">
          <CountUp from={2006} to={2046} duration={2200} delay={200} onView />
        </div>
      </section>

      <section className="visitor-idea-section reveal">
        <span className="room-section-label">PARTICIPEZ À L'AVENIR</span>

        <h2>Et vous, qu'imaginez-vous pour 2046 ?</h2>

        <p>
          Chaque grande transformation commence par une idée.
          Partagez votre vision de l'avenir dans cette salle.
        </p>

        <form className="visitor-idea-form" onSubmit={submitIdea}>
          <textarea
            value={visitorIdea}
            onChange={(event) => {
              setVisitorIdea(event.target.value);
              setIdeaSent(false);
            }}
            placeholder="Imaginez une invention, une solution ou un changement qui pourrait améliorer notre monde..."
            maxLength={500}
            required
          ></textarea>

          <div className="idea-form-footer">
            <span>{visitorIdea.length}/500 caractères</span>

            <button type="submit" disabled={visitorIdea.trim().length < 10}>
              Partager mon idée ↗
            </button>
          </div>

          {ideaSent && (
            <p className="idea-success">
              Merci pour votre imagination ! Votre idée est affichée
              dans cette session. Elle n'est pas encore enregistrée
              dans une base de données.
            </p>
          )}
        </form>
      </section>

      <footer className="room-footer reveal">
        <a href="/" className="room-logo">
          MÉMOIRE<span>2046</span>
        </a>

        <p>
          Le passé nous éclaire. Le présent nous engage.
          L'avenir nous appartient.
        </p>

        <button type="button" onClick={onBack}>
          Retour à l'accueil ↑
        </button>
      </footer>
    </main>
  );
}

export default RoomPage;