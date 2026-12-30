// EVERYTHING YOU NORMALLY WANT TO CHANGE IS IN THIS FILE.
// Keep the quotes and commas as they are.
const SITE = {
  name: "Who is Anna?",
  intro: "I research why we listen to music, and how recommendations can understand that.",

  // Your photo: put a file in the images folder, then write its name here.
  photo: "images/profile_picture.jpeg",            // e.g. "images/anna.jpg"

  // Pictures in the flower centers. Use "" for an empty flower.
  flowers: {
    about:       "images/turtle.svg",
    projects:    "images/apple.svg",
    contact:     "images/cookie.svg"
  },

  about: "The same song can mean focus, comfort or a kitchen dance party. I study the context and intent behind listening, and use that to build better music recommendations.",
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
    }
  ],

  contact: "Research, a shared project, or a song I should hear.",
  webpage: "https://hcai.at/team/hausberger/",
  webpageText: "Institute Webpage",
  email: "anna.hausberger@jku.at"
};
