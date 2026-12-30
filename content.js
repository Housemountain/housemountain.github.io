// EVERYTHING YOU NORMALLY WANT TO CHANGE IS IN THIS FILE.
// Keep the quotes and commas as they are.
const SITE = {
  name: "Who is Anna (Hausberger)?",
  intro: "I research why we listen to music and how recommender systems can understand it. I also turn research into interactive experiences, from planning to visualization.",
  // Your photo: put a file in the images folder, then write its name here.
  photo: "images/profile_picture.jpeg",            // e.g. "images/anna.jpg"

  // Pictures in the flower centers. Use "" for an empty flower.
  flowers: {
    about:       "images/turtle.svg",
    projects:    "images/apple.svg",
    contact:     "images/cookie.svg"
  },
  about: "The same song can mean focus, comfort or a kitchen dance party. I study the context and intent behind listening, explore how people perceive music and which patterns emerge, and use these insights to build better recommendations.",
  tags: ["Music recommenders", "Listening intent", "Mood & context", "LLMs", "Multimodal learning"],
  thesis: "Generating Context-based Music Playlists for Mood Regulation: An Approach Based on Contrastive Learning",

  // TO ADD A PROJECT: copy one block from { to }, (with the comma),
  // paste it at the top of the list and change the text.
  // "link" is optional: paste a web address between the quotes.
  projects: [
    {
      title: "Read Between the Tracks",
      text: "Exploring LLM-driven intent-based music recommendations.",
      where: "NLP4MusA 2026",
      link: "https://hcai.at/publications/2026_03_nlp4mus_eacl_readtracks/"
    },
    {
      title: "Closing the modality gap",
      text: "Single-branch network architectures to close the modality gap in multimodal recommendation.",
      where: "ACM Transactions on Recommender Systems, 2026",
      link: "https://hcai.at/publications/2025_09_tors_sibrar/"
    },
    {
      title: "Breaking News: Wolpertinger sighted in Linz!",
      text: "An interactive newsroom experience on the mechanics of misinformation, where visitors judge whether headlines are true or misleading and see how emotions, biases and social influence shape their decisions. Co-Project Investigator and Backend Developer.",
      where: "Ars Electronica Festival 2025",
      link: "https://ars.electronica.art/panic/de/view/breaking-news-wolpertinger-sighted-in-linz-21538ddb450c81688008f25eea2b6ae9/"
    },
    {
      title: "Why context matters",
      text: "Exploring how musical context impacts user behavior, mood, and musical preferences.",
      where: "ACM UMAP 2025",
      link: "https://hcai.at/publications/2025_06_umap_context/"
    },
    {
      title: "Exim",
      text: "Exploring intent of music listening for retrieving user-generated playlists.",
      where: "ACM SIGIR CHIIR 2025",
      link: "https://hcai.at/publications/2025_04_chiir_exim/"
    },
    {
      title: "The halo of album covers",
      text: "Investigating music track liking in the halo of album covers.",
      where: "ISMIR 2025",
      link: "https://hcai.at/publications/2025_09_ismir_halo/"
    },
      {
      title: "Hack the Hat",
      text: "A gamified exploration of hidden bias in AI-driven recruitment, where players modify a wizard graduate's CV to get it past a magical screening hat. Project Investigator, Data Scientist and Backend Developer.",
      where: "Ars Electronica Festival 2024",
      link: "https://ars.electronica.art/hope/en/hack-the-hat/"
    },
       {
      title: "Black Holes of Popularity",
      text: "A gamified art exhibit on popularity imbalance in online music consumption, where hit tracks appear as black holes threatening to swallow lesser-known music. Data Scientist and Unity Developer.",
      where: "Ars Electronica Festival 2022",
      link: "https://ars.electronica.art/planetb/en/black-holes-of-popularity/"
    },
    {
      title: "On a Journey Together",
      text: "A pop song co-created by humans and AI with team CoPeWithUs, told as a dialogue between the two that moves from contest to collaboration. Combined formal grammars for chords and melodies with tools such as Magenta.js, Groove2Groove and a pre-trained T5 model.",
      where: "AI Song Contest 2022",
      link: "https://www.aisongcontest.com/participants-2022/copewithus"
    },
    {
      title: "Representation Learning of Music Tracks",
      text: "Trained a CNN with contrastive learning on mel spectrograms, then an MLP on the learned representations to assess how suitable tracks are for anxiety-reducing music therapy sessions.",
      where: "Johannes Kepler University Linz, 2021–2022"
    },
    {
      title: "Graph-Based Music Recommendation",
      text: "Implemented a graph-based music recommender system with Neo4j and Python for the course Learning from User-generated Data.",
      where: "Johannes Kepler University Linz, 2021"
    },
  ],

  contact: "Research, a shared project, or a song I should hear.",
  webpage: "https://hcai.at/team/hausberger/",
  webpageText: "Institute Webpage",
  email: "anna.hausberger@jku.at"
};
