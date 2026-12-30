// EVERYTHING YOU NORMALLY WANT TO CHANGE IS IN THIS FILE.
// Keep the quotes and commas as they are.
const SITE = {
  name: "Who is Anna?",
  intro: "I research why we listen to music, and how recommendations can understand that.",

  // Your photo: put a file in the images folder, then write its name here.
  photo: "images/profile.svg",            // e.g. "images/anna.jpg"

  // Pictures in the flower centers. Use "" for an empty flower.
  flowers: {
    homeSticker: "images/red-panda.svg",  // small one next to your photo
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
      link: ""
    },
    {
      title: "Closing the modality gap",
      text: "Single-branch network architectures to close the modality gap in multimodal recommendation.",
      where: "ACM Transactions on Recommender Systems, 2026",
      link: ""
    },
    {
      title: "Why context matters",
      text: "Exploring how musical context impacts user behavior, mood, and musical preferences.",
      where: "ACM UMAP 2025",
      link: ""
    },
    {
      title: "Exim",
      text: "Exploring intent of music listening for retrieving user-generated playlists.",
      where: "ACM SIGIR CHIIR 2025",
      link: ""
    },
    {
      title: "The halo of album covers",
      text: "Investigating music track liking in the halo of album covers.",
      where: "ISMIR 2025",
      link: ""
    }
  ],

  contact: "Research, a shared project, or a song I should hear.",
  email: "anna@example.com"
};
