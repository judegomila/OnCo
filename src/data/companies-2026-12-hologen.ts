import type { CompanyInput } from "@/lib/schema";

/**
 * Hologen, added at the owner's request on 23 December 2026 ("can we add https://hologen.ai/ onto onco in the
 * startups"). Every fact is from the company's own website, read that day: the home, approach, team, news, contact
 * and media-kit pages. None of them mentions cancer, so the record names no cancer and says so; it is filed under AI
 * and imaging, which is what the company describes.
 */
export const companiesHologen: CompanyInput[] = [
  {
    kind: "company", asOf: "2026-12-23", id: "hologen", name: "Hologen", aka: ["Hologen Limited", "Hologen (UK) Limited"],
    hq: "London", country: "GB", companyType: "ai-software", stage: "startup", website: "https://hologen.ai/",
    sections: ["ai-computation", "imaging"], technologies: ["digital-twins-trials"], companies: ["nvidia"],
    provenance: { editedBy: "OnCo (hologen.ai)", editedOn: "2026-12-23" },
    tldr: "Hologen is a London medical AI company building what it calls Large Medicine Models, trained on scans, blood tests, genetics and clinical notes, to guide diagnosis and the design of clinical trials. Its website names no cancer work.",
    summary: "Hologen, based in London, describes itself as building \"Large Medicine Models\": AI models of human biology, one foundation model for each kind of data, drawing on medical imaging, blood tests, genetics, clinical notes and outcomes. The company says the models are meant to guide clinical action rather than only make predictions, and names two uses: in the clinic, sharpening diagnosis from a patient's information, and in trial design, a model score fixed in advance that summarises each participant's likely outcome so that a trial needs fewer people to show an effect. It says its work is held to medical device standards and done in a way compliant with ISO 13485, the quality management standard for medical devices; it does not say that any product has been cleared or approved by a regulator.\n\nThe founders' scientific roots are at University College London and King's College London. Parashkev Nachev, professor of neurology at UCL, is chief scientific officer; Sebastien Ourselin, of King's College London, is chief data officer; and M. Jorge Cardoso, of King's College London and the founder of the MONAI open-source medical imaging framework, is chief AI officer. Roland Tegeder, formerly a partner at Goldman Sachs, is chief executive, and Chris Goddard, formerly chief technology officer of G-Research, is chief technology officer.\n\nIn November 2026 Hologen and Sysmex, the blood-testing company, set up a joint venture, Saibogen, to turn routine blood test results into clinical information. The company also lists a collaboration with the gene therapy company MeiraGTx announced in March 2025, work with NVIDIA on what it calls AI clinical scientists, and a drug development arm, Reogen, led by Jacopo Andreose, formerly chief executive of Angelini Pharma.",
    notes: [
      "Read on hologen.ai on 23 December 2026. None of the six pages read mentions cancer, oncology or a tumour type; the record is here because the owner asked for it, and should be linked to cancers only when the company publishes cancer work.",
      "Two registered companies are listed on the contact page: Hologen Limited, Guernsey company number 74905, and Hologen (UK) Limited, England and Wales company number 14666561. Neither was checked at its registry.",
      "Founding year, funding and investors are not stated on the pages read, so none is recorded.",
      "The Sysmex, MeiraGTx and NVIDIA announcements were read only as headlines on the company's news page, not in full.",
    ],
    links: [
      { label: "Official website", url: "https://hologen.ai/" },
      { label: "Approach", url: "https://hologen.ai/approach" },
      { label: "Team", url: "https://hologen.ai/team" },
      { label: "News", url: "https://hologen.ai/news" },
      { label: "Contact and registered offices", url: "https://hologen.ai/contact" },
    ],
  },
];
