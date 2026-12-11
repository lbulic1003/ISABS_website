// 14th conference invited speakers, as listed on isabs.hr/14th-conference-invited-speakers/.
export type Speaker = { name: string; affiliation: string; talk: string };
export type SpeakerGroup = { title: string; note?: string; speakers: Speaker[] };

export const speakers14: SpeakerGroup[] = [
  {
    "title": "Nobel Laureate Lectures",
    "speakers": [
      {
        "name": "Aaron Ciechanover",
        "affiliation": "Nobel Prize in Chemistry 2004; Technion – Israel Institute of Technology, Haifa, Israel",
        "talk": "TBA"
      },
      {
        "name": "Gregg Semenza",
        "affiliation": "Nobel Prize in Physiology and Medicine 2019; John's Hopkins School of Medicine, Baltimore, MD, USA",
        "talk": "(My) Life with Oxygen"
      },
      {
        "name": "Thomas Südhof",
        "affiliation": "Nobel Prize in Physiology and Medicine 2013; University of Stanford, Palo Alto, CA, USA",
        "talk": "My Path in Science Before and After the Prize"
      }
    ]
  },
  {
    "title": "ISABS Special Lecture",
    "speakers": [
      {
        "name": "Henry Erlich",
        "affiliation": "Benioff UCSF Children’s Hospital Oakland Research Institute, Oakland, CA, USA",
        "talk": "From the Double Helix to the Genomics Information Explosion"
      }
    ]
  },
  {
    "title": "ISABS Special Event",
    "speakers": [
      {
        "name": "Garry Kasparov",
        "affiliation": "Office of Garry Kasparov, New York, NY, USA",
        "talk": "The Chessboard of Artificial Intelligence and Human Creativity"
      }
    ]
  },
  {
    "title": "14th ISABS and Mayo Clinic Conference: Advances in Application of Artificial Intelligence in Precision Medicine",
    "speakers": [
      {
        "name": "Itzhak Attia",
        "affiliation": "Mayo Clinic, Rochester, MN, USA",
        "talk": "From Screening to Action: AI for Detecting and Managing Asymptomatic Cardiac Disease"
      },
      {
        "name": "Veronique Belzil",
        "affiliation": "Vanderbilt University Medical Center, Nashville, TN, USA",
        "talk": "Data-Driven Discovery of Latent ALS Phenotypes through ICA and EHR-based AI Modeling"
      },
      {
        "name": "Richard Braatz",
        "affiliation": "MIT, Cambridge, MA, USA",
        "talk": "Artificial Intelligence and Machine Learning in Biomanufacturing"
      },
      {
        "name": "Gian Marco Conte",
        "affiliation": "Mayo Clinic, Rochester, MN, USA",
        "talk": "From Code to Clinic: Challenges and Opportunities in Translating AI into Radiology Practice"
      },
      {
        "name": "Antonio Esposito",
        "affiliation": "San Raffaele Hospital and Vita-Salute San Raffaele University, Milan, Italy",
        "talk": "Imaging-Driven AI Models: Personalizing Cardiovascular Medicine"
      },
      {
        "name": "Claudio Franceschi",
        "affiliation": "Alma Mater Studiorum, University of Bologna, Bologna, Italy",
        "talk": "Inflammaging: It Is Time for Clinical Application"
      },
      {
        "name": "Alex Gotler",
        "affiliation": "Teva Pharmaceuticals, Tel Aviv, Israel",
        "talk": "Realizing the Promise of Digital Biomarkers: Challenges and Pharma’s Role in Development"
      },
      {
        "name": "Steven Hart",
        "affiliation": "Mayo Clinic, Rochester, MN, USA",
        "talk": "AI in Pathology: Use Cases For and Against—A Framework for Preserving Brain Capital in the Diagnostic Apex"
      },
      {
        "name": "Vitaly Herasevich",
        "affiliation": "Mayo Clinic, Rochester, MN, USA",
        "talk": "From Paper Charts to Hospital-Wide Deterioration Detection: AMP, CEDAR, and Sepsis Surveillance"
      },
      {
        "name": "Yufei Huang",
        "affiliation": "UPMC Hillman Cancer Center, University of Pittsburgh, Pittsburgh, PA, USA",
        "talk": "Spatially Intelligent Oncology: Integrating Multimodal AI to Decode and Treat Tumors"
      },
      {
        "name": "David Jones",
        "affiliation": "Mayo Clinic, Rochester, MN, USA",
        "talk": "Treating the Complex Brain: How AI Enhances Expertise in Dementia Care"
      },
      {
        "name": "Manolis Kellis",
        "affiliation": "Massachusetts Institute of Technology, The Broad Institute, Cambridge, MA, USA",
        "talk": "AI Foundation Models for Genomic Medicine, Drug Development, Protein Structure-to-Function, and Personalized Therapeutics"
      },
      {
        "name": "Shelby Kutty",
        "affiliation": "BayCare Health System, Clearwater, FL, USA",
        "talk": "Artificial Intelligence and Echocardiography for Cardiovascular Procedure Planning: From Automated Quantification to Patient-Specific Digital Twins"
      },
      {
        "name": "Edward Laskowski",
        "affiliation": "Mayo Clinic, Rochester, MN, USA",
        "talk": "Too Much Too Soon? The Impact of AI on Clinical Reasoning and the Physician-Patient Relationship"
      },
      {
        "name": "Gordan Lauc",
        "affiliation": "University of Zagreb, Faculty of Pharmacy and Biochemistry, Zagreb, Croatia; Genos Ltd., Zagreb, Croatia",
        "talk": "immunoglobulin Glycans as Biomarkers and Functional Effectors of Inflammaging"
      },
      {
        "name": "Andrea Britta Maier",
        "affiliation": "National University of Singapore, Singapore",
        "talk": "Precision Geromedicine: Changing the Health Narrative"
      },
      {
        "name": "Shounak Majumder",
        "affiliation": "Mayo Clinic, Rochester, MN, USA",
        "talk": "AI Tools for the Diagnosis and Management of Pancreatic Diseases"
      },
      {
        "name": "Michal Melamed",
        "affiliation": "Teva Pharmaceuticals, Tel Aviv, Israel",
        "talk": "From Images to Insights: Using AI to Identify the Right Cells"
      },
      {
        "name": "Samia Mora",
        "affiliation": "Brigham and Women's Hospital and Harvard Medical School, Boston, MA, USA",
        "talk": "Reducing Inflammation to Prevent Cardiovascular Disease"
      },
      {
        "name": "Eskeatnaf Mulugeta",
        "affiliation": "Erasmus University Medical Center Rotterdam, Rotterdam, Netherlands",
        "talk": "AI Meets the Non-Coding Genome: Decoding Biological Function and Disease"
      },
      {
        "name": "Dennis Murphree",
        "affiliation": "Mayo Clinic, Rochester, MN, USA",
        "talk": "An AI-Enabled Automated Triage System for Digital Dermatopathology"
      },
      {
        "name": "Falk Nimmerjahn",
        "affiliation": "Friedrich-Alexander-Universität Erlangen-Nürnberg, Erlangen, Germany",
        "talk": "The Sugar Switch: Pro- and Anti-Inflammatory Activities of IgG Regulated by Glycosylation"
      },
      {
        "name": "Dragan Primorac",
        "affiliation": "St. Catherine Specialty Hospital, Zagreb, Croatia; Medical Schools, Universities of Split, Osijek and Rijeka, Croatia; University of Pittsburgh School of Medicine, Pittsburgh, PA; Eberly College of Science, The Pennsylvania State University, University Park, State College, PA, USA; The Henry C. Lee College of Criminal Justice and Forensic Sciences, University of New Haven, West Haven, CT, USA",
        "talk": "Artificial Intelligence–Driven Multi Omics Comparison of Micro Fragmented Adipose Tissue (MFAT) and Hyaluronic Acid (HA) in Knee Osteoarthritis"
      },
      {
        "name": "Nataša Pržulj",
        "affiliation": "Mohamed bin Zayed University of Artificial Intelligence, Abu Dhabi, UAE",
        "talk": "Multi-Omics Data Fusion for Precision Medicine and Precision Therapeutics"
      },
      {
        "name": "Juan Retamero",
        "affiliation": "Tempus AI, Chicago, IL, USA",
        "talk": "Reimagining Precision Oncology Through AI-Native Workflows"
      },
      {
        "name": "Santiago Romero-Brufau",
        "affiliation": "Mayo Clinic, Rochester, MN, USA",
        "talk": "Using GenAI and Machine Learning to Identify Surgical Candidacy: An Otolaryngology - Head & Neck Use Case"
      },
      {
        "name": "Parth S. Shah",
        "affiliation": "Dartmouth Health, Lebanon, NH, USA",
        "talk": "Advancing Precision Medicine through Integrative Genomics, Transcriptomics, Epigenomics, and Artificial Intelligence"
      },
      {
        "name": "Heath Skinner",
        "affiliation": "UPMC Hillman Cancer Center, University of Pittsburgh, Pittsburgh, PA, USA",
        "talk": "AI-Assisted Biomarker Development in Head and Neck Cancer"
      },
      {
        "name": "Natalia Trayanova",
        "affiliation": "John's Hopkins University, Baltimore, MA, USA",
        "talk": "Multimodal AI to Predict Risk of Sudden Cardiac Death"
      },
      {
        "name": "Carmen Terzic",
        "affiliation": "Mayo Clinic, Rochester, MN, USA",
        "talk": "Cutting-Edge Tools for Critical Diagnoses: Deep Learning and Large Language Models in Spinal Metastasis Detection"
      },
      {
        "name": "Louis Vaickus",
        "affiliation": "Dartmouth Health, Lebanon, NH, USA",
        "talk": "Applications of AI in Pathology"
      },
      {
        "name": "Samuel Volchenboum",
        "affiliation": "University of Chicago, Chicago, IL, USA",
        "talk": "AI Won't Cure Childhood Cancer, But It Will Help the People Who Do"
      },
      {
        "name": "Mark Waddle",
        "affiliation": "Mayo Clinic, Rochester, MN, USA",
        "talk": "Real World Applications of AI in Radiation Oncology: Personalizing Treatment and Improving Efficiency"
      }
    ]
  },
  {
    "title": "Moses Schanfield Memorial Symposium on Artificial Intelligence in Forensic and Anthropological Genetics",
    "speakers": [
      {
        "name": "Bruce Budowle",
        "affiliation": "University of Helsinki, Helsinki, Finland",
        "talk": "Artificial Intelligence Enables Scale, Consistency, and Rigor in Forensic Identity Inference"
      },
      {
        "name": "John A. (Tony) Capra",
        "affiliation": "University of California, San Francisco, CA, USA",
        "talk": "AI as a Time Machine: Inferring Ancient Molecular Phenotypes"
      },
      {
        "name": "Mateja Hajdinjak",
        "affiliation": "Max Planck Institute for Evolutionary Anthropology, Leipzig, Germany",
        "talk": "Neandertals in Focus: What New Genomes Tell Us About Their Biology and Interactions With Humans"
      },
      {
        "name": "Mitchell Holland",
        "affiliation": "Pennsylvania State University, State College, PA, USA",
        "talk": "Probabilistic Intelligence for Mitochondrial DNA Mixture Deconvolution"
      },
      {
        "name": "Manfred Kayser",
        "affiliation": "Erasmus University Medical Center Rotterdam, Rotterdam, Netherlands",
        "talk": "AI-Driven Insights into the Genetic Basis of Human Facial Variation"
      },
      {
        "name": "Johannes Krause",
        "affiliation": "Max Planck Institute for Evolutionary Anthropology, Leipzig, Germany",
        "talk": "The Genetic History of the Western Balkans and the Impact of Slavic Migrations"
      },
      {
        "name": "Ewelina Pośpiech",
        "affiliation": "Pomeranian Medical University in Szczecin, Szczecin, Poland",
        "talk": "Bridging Genomic and Epigenomic Data via Machine Learning for Forensic DNA Phenotyping"
      },
      {
        "name": "Antti Sajantila",
        "affiliation": "University of Helsinki, Helsinki, Finland",
        "talk": "Predicting Geolocation from Viral DNA Using AI"
      }
    ]
  },
  {
    "title": "Crime Scene Investigation Training Course: \"The 1996 Crash of U.S. Commerce Secretary Ron Brown's Aircraft in Croatia: Forensic Investigation, Identification, and Legacy\"",
    "speakers": [
      {
        "name": "Šimun Anđelinović",
        "affiliation": "University Hospital of Split, Split, Croatia",
        "talk": "Revisiting the CT‑43 Crash Near Dubrovnik After Three Decades: Forensic Inquiry, Diplomatic Legacy, and Croatian–American Partnership"
      },
      {
        "name": "Ira Titunik",
        "affiliation": "Sarasota, FL, USA",
        "talk": "The Ron Brown Forensic Controversy"
      }
    ],
    "note": "Joint Event by ISABS, Ministry of the Interior, American Academy of Forensic Sciences (AAFS), and University of Split, Faculty of Forensic Sciences"
  }
];
