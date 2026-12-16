// ISABS Committee, as listed on isabs.hr/committee/ (last updated June 2026).
export type Member = { name: string; affiliation: string; role?: string; deceased?: boolean; photo?: string };
export type Group = { title: string; members: Member[] };

export const committee: Group[] = [
  {
    "title": "ISABS Conferences Founding Members",
    "members": [
      {
        "name": "Dragan Primorac",
        "affiliation": "ISABS & St. Catherine Specialty Hospital, Zagreb, Croatia; Universities of Split, Osijek and Rijeka, Croatia; Eberly College of Science, The Pennsylvania State University, University Park, State College, PA, USA; The Henry C. Lee College of Criminal Justice and Forensic Sciences, University of New Haven, West Haven, CT, USA; Sana Kliniken, Coburg, Germany; School of Medicine, University of Pittsburgh, Pittsburgh, PA, USA"
      },
      {
        "name": "Moses Schanfield",
        "affiliation": "George Washington University, Washington, DC, USA",
        "deceased": true
      },
      {
        "name": "Stanimir Vuk-Pavlović",
        "affiliation": "Mayo Clinic College of Medicine, Rochester, MN, USA"
      }
    ]
  },
  {
    "title": "Leadership",
    "members": [
      {
        "name": "Dragan Primorac",
        "affiliation": "ISABS & St. Catherine Specialty Hospital, Zagreb, Croatia; Universities of Split, Osijek and Rijeka, Croatia; Eberly College of Science, The Pennsylvania State University, University Park, State College, PA, USA; The Henry C. Lee College of Criminal Justice and Forensic Sciences, University of New Haven, West Haven, CT, USA; Sana Kliniken, Coburg, Germany; School of Medicine, University of Pittsburgh, Pittsburgh, PA, USA",
        "role": "President",
        "photo": "/img/people/dragan-primorac.webp"
      },
      {
        "name": "Gordan Lauc",
        "affiliation": "Faculty of Pharmacy and Biochemistry, University of Zagreb and Genos Ltd, Zagreb, Croatia",
        "role": "Vice President",
        "photo": "/img/people/gordan-lauc.webp"
      },
      {
        "name": "Petar Projić",
        "affiliation": "International Center for Applied Biological Research, Zagreb, Croatia",
        "role": "Secretary-General",
        "photo": "/img/people/petar-projic.webp"
      }
    ]
  },
  {
    "title": "Director of the Forensic and Anthropological Genetic Programs of ISABS 2013-2022",
    "members": [
      {
        "name": "Manfred Kayser",
        "affiliation": "Erasmus University Medical Center Rotterdam, The Netherlands"
      }
    ]
  },
  {
    "title": "Director of Mayo Clinic Lectures in Individualized Medicine Programs of ISABS 2013-2022",
    "members": [
      {
        "name": "Tamás Ördög",
        "affiliation": "Mayo Clinic, Rochester, MN, USA"
      }
    ]
  },
  {
    "title": "Croatian Medical Journal",
    "members": [
      {
        "name": "Mario Šekerija",
        "affiliation": "Croatian Institute of Public Health (HZJZ), Zagreb, Croatia"
      }
    ]
  },
  {
    "title": "Molecular and Cellular Medicine Committee",
    "members": [
      {
        "name": "Parth Shah",
        "affiliation": "Dartmouth Health, Lebanon, NH, USA",
        "role": "Chair"
      },
      {
        "name": "Anthony Atala",
        "affiliation": "Wake Forest Institute For Regenerative Medicine, Winston-Salem, NC, USA"
      },
      {
        "name": "Aaron Ciechanover",
        "affiliation": "Nobel Prize in Chemistry 2004; Technion - Israel Institute of Technology, Haifa, Israel"
      },
      {
        "name": "Henry Erlich",
        "affiliation": "Children's Hospital Oakland Research Institute, Oakland, CA, USA"
      },
      {
        "name": "Francis Glorieux",
        "affiliation": "Genetics Unit, Shriners Hospital for Children and McGill University, Montreal, QC, Canada",
        "deceased": true
      },
      {
        "name": "Robert Huber",
        "affiliation": "Nobel Prize in Chemistry 1988; Max-Planck-Institute, Martinsried, Germany"
      },
      {
        "name": "Doron Lancet",
        "affiliation": "Weizmann Institute of Science, Rehovot, Israel"
      },
      {
        "name": "Paul Modrich",
        "affiliation": "Nobel Prize in Chemistry 2015, Duke University Medical Center, Durham, NC, USA"
      },
      {
        "name": "Sir Richard J. Roberts",
        "affiliation": "Nobel Prize in Physiology or Medicine, 1993; New England Biolabs, Ipswich, USA"
      },
      {
        "name": "David I. Smith",
        "affiliation": "Mayo Clinic College of Medicine, Rochester, MN, USA"
      },
      {
        "name": "Ada Yonath",
        "affiliation": "Nobel Prize in Chemistry 2009; Weizmann Institute of Science, Rehovot, Israel",
        "deceased": true
      }
    ]
  },
  {
    "title": "Anthropology and Global Health Committee",
    "members": [
      {
        "name": "Damir Marijanović",
        "affiliation": "Institute for Anthropological Research, Zagreb, Croatia",
        "role": "Chair"
      },
      {
        "name": "Saša Missoni",
        "affiliation": "Institute for Anthropological Research, Zagreb, Croatia"
      },
      {
        "name": "Noel Cameron",
        "affiliation": "School of Sports, Exercise and Health Sciences, Loughborough University, UK"
      },
      {
        "name": "Ranjan Deka",
        "affiliation": "Center for Genome Information, Department of Environmental Health, College of Medicine, University of Cincinnati, USA"
      },
      {
        "name": "Ellen Demerath",
        "affiliation": "Center for Neurobehavioral Development, School of Public Health, Division of Epidemiology and Community Health, University of Minnesota, USA"
      },
      {
        "name": "Florin Grigorescu",
        "affiliation": "UMR204 NUTRIPASS, University of Montpellier, France"
      },
      {
        "name": "Slawomir Koziel",
        "affiliation": "Polish Academy of Sciences, Warsaw, Poland"
      },
      {
        "name": "Mathieu Roelants",
        "affiliation": "Department of Youth Health Care, Katholieke Universiteit Leuven, Belgium"
      },
      {
        "name": "Pavao Rudan",
        "affiliation": "Croatian Academy of Arts and Sciences, Zagreb, Croatia"
      },
      {
        "name": "Frank Rühli",
        "affiliation": "Institute of Evolutionary Medicine, University of Zurich, Switzerland"
      },
      {
        "name": "Lawrence M. Schell",
        "affiliation": "Department of Anthropology, University at Albany, USA"
      },
      {
        "name": "Serena Tucci",
        "affiliation": "Yale University, New Haven, CT, USA"
      }
    ]
  },
  {
    "title": "Forensic Genetics and Legal Frameworks Committee",
    "members": [
      {
        "name": "Mitchell Holland",
        "affiliation": "The Pennsylvania State University, State College, PA, USA",
        "role": "Chair"
      },
      {
        "name": "Michael Baden",
        "affiliation": "former Chief Medical Examiner, New York City, NY, USA"
      },
      {
        "name": "Frederick Bieber",
        "affiliation": "Harvard Medical School and Brigham and Women's Hospital, Boston, MA, USA"
      },
      {
        "name": "Zoran Budimlija",
        "affiliation": "NYU Langone Health, New York, NY, USA"
      },
      {
        "name": "Bruce Budowle",
        "affiliation": "Health Science Center, University of North Texas, Fort Worth, TX, USA"
      },
      {
        "name": "Cassandra Calloway",
        "affiliation": "UCSF Children’s Hospital Oakland Research Institute, Oakland, CA, USA"
      },
      {
        "name": "Manfred Kayser",
        "affiliation": "Erasmus University Medical Center Rotterdam, The Netherlands"
      },
      {
        "name": "Sree Kanthaswamy",
        "affiliation": "University of California–Davis, Davis, CA, USA, and The University of California Davis, College of Biological Sciences, Davis, CA, USA"
      },
      {
        "name": "Henry Lee",
        "affiliation": "Henry C. Lee College of Criminal Justice and Forensic Sciences, University of New Haven, and Henry C. Lee Institute of Forensic Science, West Haven, CT, USA",
        "deceased": true
      },
      {
        "name": "Walther Parson",
        "affiliation": "Institute of Legal Medicine, Innsbruck Medical University, Innsbruck, Austria"
      },
      {
        "name": "Damir Primorac",
        "affiliation": "Faculty of Forensic Sciences, University of Split, Split, Croatia"
      },
      {
        "name": "Antti Sajantila",
        "affiliation": "Department of Forensic Medicine, University of Helsinki, Helsinki, Finland"
      }
    ]
  },
  {
    "title": "Course Committee",
    "members": [
      {
        "name": "Vedrana Škaro",
        "affiliation": "International Center for Applied Biological Research, Zagreb, Croatia",
        "role": "Chair"
      },
      {
        "name": "Damir Marjanović",
        "affiliation": "Institute for Anthropological Research, Zagreb, Croatia and International Burch University, Sarajevo, Bosnia and Herzegovina",
        "role": "Vice Chair"
      },
      {
        "name": "Miran Čoklo",
        "affiliation": "Institute for Anthropological Research, Zagreb, Croatia"
      },
      {
        "name": "Henry C Lee",
        "affiliation": "Henry C. Lee College of Criminal Justice & Forensic Sciences, University of New Haven, West Haven, CT, USA",
        "deceased": true
      }
    ]
  },
  {
    "title": "International Advisory Committee",
    "members": [
      {
        "name": "Martina Glavan",
        "affiliation": "Yale University, New Haven, USA",
        "role": "Chair"
      },
      {
        "name": "Jasna Karačić Zanetti",
        "affiliation": "Health Diplomacy, Bruxelles, Belgium",
        "role": "Vice Chair"
      },
      {
        "name": "Tejas Patel",
        "affiliation": "Apex Heart Institute, Ahmedabad, India"
      },
      {
        "name": "Lara Primorac",
        "affiliation": "UPenn, Philadelphia, USA"
      }
    ]
  },
  {
    "title": "Young Investigator Award Committee",
    "members": [
      {
        "name": "Šimun Anđelinović",
        "affiliation": "University Hospital Center, Split, Croatia, School of Medicine and University Department of Forensic Sciences, University of Split, Split, Croatia",
        "role": "Chair"
      },
      {
        "name": "Anthony Atala",
        "affiliation": "Wake Forest University, Winston Salem, NC, USA",
        "role": "Vice Chair"
      },
      {
        "name": "Ivana Erceg Ivkošić",
        "affiliation": "St. Catherine Specialty Hospital, Zagreb, Croatia"
      },
      {
        "name": "Manfred Kayser",
        "affiliation": "Erasmus University Medical Center, Rotterdam, The Netherlands"
      },
      {
        "name": "Ljubica Odak",
        "affiliation": "Children’s Hospital Zagreb, Zagreb, Croatia"
      },
      {
        "name": "Tamas Ordog",
        "affiliation": "Mayo Clinic, Rochester, MN, USA"
      },
      {
        "name": "Andrea Skelin",
        "affiliation": "Genos Ltd, and St. Catherine Specialty Hospital, Zagreb, Croatia"
      },
      {
        "name": "Vedrana Škaro",
        "affiliation": "International Center for Applied Biological Research, Zagreb, Croatia"
      },
      {
        "name": "Inga Urlić",
        "affiliation": "Faculty of Science, University of Zagreb, Zagreb, Croatia"
      }
    ]
  },
  {
    "title": "Future Scientist Award Committee",
    "members": [
      {
        "name": "Dragan Primorac",
        "affiliation": "ISABS & St. Catherine Specialty Hospital, Zagreb, Croatia; Universities of Split, Osijek and Rijeka, Croatia; Eberly College of Science, The Pennsylvania State University, University Park, State College, PA, USA; The Henry C. Lee College of Criminal Justice and Forensic Sciences, University of New Haven, West Haven, CT, USA; Sana Kliniken, Coburg, Germany; School of Medicine, University of Pittsburgh, Pittsburgh, PA, USA",
        "role": "Chair"
      },
      {
        "name": "Aaron Ciechanover",
        "affiliation": "Nobel Prize in Chemistry 2004; Technion – Israel Institute of Technology, Haifa, Israel",
        "role": "Vice Chair"
      },
      {
        "name": "Sir Richard John Roberts",
        "affiliation": "Nobel Prize in medicine in Physiology and Medicine, 1993; Northeastern University, Boston, MA, USA &amp; New England Biolabs, Ipswich, MA, USA"
      },
      {
        "name": "Božo Pavičin",
        "affiliation": "Ministry of Science and Education of the Republic of Croatia"
      },
      {
        "name": "Dubravka Brezak Stamać",
        "affiliation": "Education and Teacher Training Agency of the Republic of Croatia"
      },
      {
        "name": "Manolis Kelis",
        "affiliation": "Massachusetts Institute of Technology, The Broad Institute, Cambridge, MA, USA"
      },
      {
        "name": "Tamas Ordog",
        "affiliation": "Mayo Clinic, Rochester, MN, USA"
      },
      {
        "name": "Mitchell Holland",
        "affiliation": "Pennsylvania State University, State College, PA, USA"
      },
      {
        "name": "Henry Erlich",
        "affiliation": "Children’s Hospital Oakland Research Institute, Oakland, CA, USA"
      },
      {
        "name": "Damir Marjanović",
        "affiliation": "Institute for Anthropological Research, Zagreb, Croatia, and International Burch University, Sarajevo, Bosnia and Herzegovina"
      },
      {
        "name": "Henry Lee",
        "affiliation": "Henry C. Lee College of Criminal Justice and Forensic Sciences, University of New Haven, and Henry C. Lee Institute of Forensic Science, West Haven, CT, USA",
        "deceased": true
      },
      {
        "name": "Petar Projić",
        "affiliation": "International Center for Applied Biological Research, Zagreb, Croatia"
      }
    ]
  },
  {
    "title": "Science, Society & Ethical Committee",
    "members": [
      {
        "name": "Johannes Brachman",
        "affiliation": "Medical School Regiomed, Germany; University of Split, Split, Croatia"
      },
      {
        "name": "Alemka Markotić",
        "affiliation": "Clinic of Infectious Diseases “Dr. Fran Mihaljevic”, Zagreb, Croatia"
      },
      {
        "name": "Renata Zadro",
        "affiliation": "St. Catherine Specialty Hospital, Zagreb, Croatia"
      },
      {
        "name": "Matea Primorac",
        "affiliation": "McKinsey & Co., Croatia; St. Catherine Specialty Hospital, Zagreb, Croatia"
      }
    ]
  },
  {
    "title": "Fellowship Committee",
    "members": [
      {
        "name": "Natalija Novokmet",
        "affiliation": "Institute for Anthropological Research, Zagreb, Croatia"
      },
      {
        "name": "Jelena Šarac",
        "affiliation": "Institute for Anthropological Research, Zagreb, Croatia"
      },
      {
        "name": "Inga Urlić",
        "affiliation": "Faculty of Science, University of Zagreb, Croatia"
      }
    ]
  },
  {
    "title": "Publications, Electronic Information & Communications Committee",
    "members": [
      {
        "name": "Jelena Šarac",
        "affiliation": "Institute for Anthropological Research, Zagreb, Croatia",
        "role": "Chair"
      },
      {
        "name": "Moti Giladi",
        "affiliation": "ISABS Office in Caesarea, Caesarea, Israel"
      },
      {
        "name": "Ivana Šamija Projić",
        "affiliation": "University Hospital Center Zagreb, Zagreb, Croatia"
      },
      {
        "name": "Josip Crnjac",
        "affiliation": "Faculty of Forensic Sciences, University of Split, Split, Croatia"
      }
    ]
  },
  {
    "title": "Membership & Publication Committee",
    "members": [
      {
        "name": "Petar Brlek",
        "affiliation": "St. Catherine Specialty Hospital, Zagreb, Croatia"
      },
      {
        "name": "Petar Projić",
        "affiliation": "International Center for Applied Biological Research, Zagreb, Croatia"
      }
    ]
  },
  {
    "title": "General Service Committee",
    "members": [
      {
        "name": "Davor Babić",
        "affiliation": "University of Pittsburgh Medical Center, Zabok, Croatia",
        "role": "Chair"
      },
      {
        "name": "Severina Ević",
        "affiliation": "St. Catherine Specialty Hospital, Zagreb, Croatia"
      }
    ]
  },
  {
    "title": "Ph.D. Students Committee",
    "members": [
      {
        "name": "Martina Smolić",
        "affiliation": "University of Osijek, Faculty of Dental Medicine and Health, Osijek, Croatia",
        "role": "Chair"
      },
      {
        "name": "Damir Marjanović",
        "affiliation": "Institute for Anthropological Research, Zagreb, Croatia and International Burch University, Sarajevo, Bosnia and Herzegovina",
        "role": "Vice Chair"
      },
      {
        "name": "Johannes Brachman",
        "affiliation": "Sana Kliniken, Coburg, Germany"
      }
    ]
  },
  {
    "title": "Students Committee",
    "members": [
      {
        "name": "Luka Bulić",
        "affiliation": "St. Catherine Specialty Hospital, Zagreb, Croatia",
        "role": "Chair"
      },
      {
        "name": "Petar Brlek",
        "affiliation": "St. Catherine Specialty Hospital, Zagreb, Croatia",
        "role": "Co-chair"
      },
      {
        "name": "Mei Dulabic Chalfe",
        "affiliation": "Columbia University, New York, NY, United States"
      },
      {
        "name": "Ante Čolak",
        "affiliation": "Medical School, University of Zagreb, Zagreb, Croatia"
      },
      {
        "name": "Đurđica Kovačić",
        "affiliation": "Medical School, University of Zagreb, Zagreb, Croatia"
      },
      {
        "name": "Jelena Kovačić",
        "affiliation": "Medical School, University of Zagreb, Zagreb, Croatia"
      },
      {
        "name": "Jana Mešić",
        "affiliation": "St. Catherine Specialty Hospital, Zagreb, Croatia"
      },
      {
        "name": "Nika Miličević",
        "affiliation": "Faculty of Science, University of Zagreb, Zagreb, Croatia"
      },
      {
        "name": "Zvonimir Mlinarić",
        "affiliation": "Faculty of Pharmacy and Biochemistry, University of Zagreb, Zagreb, Croatia"
      },
      {
        "name": "Tonia Škoprc",
        "affiliation": "Medical School, University of Split, Split, Croatia"
      }
    ]
  },
  {
    "title": "High School Students Committee",
    "members": [
      {
        "name": "Luka Bulić",
        "affiliation": "St. Catherine Specialty Hospital, Zagreb, Croatia",
        "role": "Chair"
      },
      {
        "name": "Frederick Bieber",
        "affiliation": "Harvard Medical School and Brigham and Women's Hospital, Boston, MA, USA"
      },
      {
        "name": "Eva Brenner",
        "affiliation": "St. Catherine Specialty Hospital, Zagreb, Croatia"
      },
      {
        "name": "Josip Crnjac",
        "affiliation": "Faculty of Forensic Sciences, University of Split, Split, Croatia"
      },
      {
        "name": "Vanessa Dimov",
        "affiliation": "ROSS SCHOOL, East Hampton, NY, United States"
      },
      {
        "name": "Ivana Erceg Ivkošić",
        "affiliation": "St. Catherine Specialty Hospital, Zagreb, Croatia"
      },
      {
        "name": "Henry Erlich",
        "affiliation": "Children's Hospital Oakland Research Institute, Oakland, CA, USA"
      },
      {
        "name": "Mitchell Holland",
        "affiliation": "Pennsylvania State University, State College, PA, USA"
      },
      {
        "name": "Nenad Hrvatin",
        "affiliation": "Clinical Hospital Centre Rijeka, Rijeka, Croatia"
      },
      {
        "name": "Ante Ivkošić",
        "affiliation": "Clinical Hospital \"Sveti Duh\", Zagreb, Croatia"
      },
      {
        "name": "Natalija Novokmet",
        "affiliation": "Institute for Anthropological Research, Zagreb, Croatia"
      },
      {
        "name": "Petar Projić",
        "affiliation": "International Center for Applied Biological Research, Zagreb, Croatia"
      },
      {
        "name": "Vedrana Škaro",
        "affiliation": "International Center for Applied Biological Research, Zagreb, Croatia"
      },
      {
        "name": "Inga Urlić",
        "affiliation": "Faculty of Science, University of Zagreb, Zagreb, Croatia"
      }
    ]
  },
  {
    "title": "2026 ISABS Organizing Committee",
    "members": [
      {
        "name": "Damir Marjanović",
        "affiliation": "Institute for Anthropological Research, Zagreb, Croatia, and International Burch University, Sarajevo, Bosnia and Herzegovina",
        "role": "Chair"
      },
      {
        "name": "Gordan Lauc",
        "affiliation": "Faculty of Pharmacy and Biochemistry, University of Zagreb and Genos Ltd, Zagreb, Croatia",
        "role": "Vice Chair"
      },
      {
        "name": "Davor Babić",
        "affiliation": "University of Pittsburgh Medical Center, Zabok, Croatia"
      },
      {
        "name": "Lidija Bach Rojecky",
        "affiliation": "University of Zagreb, School of Pharmacy and Biochemistry, Zagreb, Croatia"
      },
      {
        "name": "Anja Bošnjaković",
        "affiliation": "Institute for Anthropological Research, Zagreb, Croatia"
      },
      {
        "name": "Eva Brenner",
        "affiliation": "St. Catherine Specialty Hospital, Zagreb, Croatia"
      },
      {
        "name": "Petar Brlek",
        "affiliation": "St. Catherine Specialty Hospital, Zagreb, Croatia"
      },
      {
        "name": "Luka Bulić",
        "affiliation": "St. Catherine Specialty Hospital, Zagreb, Croatia"
      },
      {
        "name": "Krešimir Budić",
        "affiliation": "Institute for Anthropological Research, Zagreb, Croatia"
      },
      {
        "name": "Miran Čoklo",
        "affiliation": "Institute for Anthropological Research, Zagreb, Croatia"
      },
      {
        "name": "Ivana Erceg Ivkošić",
        "affiliation": "St. Catherine Specialty Hospital, Zagreb, Croatia"
      },
      {
        "name": "Dubravka Havaš Auguštin",
        "affiliation": "Institute for Anthropological Research, Zagreb, Croatia"
      },
      {
        "name": "Antonija Jonjić",
        "affiliation": "Institute for Anthropological Research, Zagreb, Croatia"
      },
      {
        "name": "Jasna Karačić Zanetti",
        "affiliation": "Health Diplomacy, Brussels, Belgium"
      },
      {
        "name": "Nina Karlović",
        "affiliation": "Institute for Anthropological Research, Zagreb, Croatia"
      },
      {
        "name": "Jana Mešić",
        "affiliation": "St. Catherine Specialty Hospital, Zagreb, Croatia"
      },
      {
        "name": "Zvonimir Mlinarić",
        "affiliation": "Faculty of Pharmacy and Biochemistry, University of Zagreb, Zagreb, Croatia"
      },
      {
        "name": "Rafaela Mrdjen Hodžić",
        "affiliation": "Institute for Anthropological Research, Zagreb, Croatia"
      },
      {
        "name": "Natalija Novokmet",
        "affiliation": "Institute for Anthropological Research, Zagreb, Croatia"
      },
      {
        "name": "Ljubica Odak",
        "affiliation": "Children's Hospital, Zagreb, Croatia"
      },
      {
        "name": "Irena Polić",
        "affiliation": "Institute for Anthropological Research, Zagreb, Croatia"
      },
      {
        "name": "Damir Primorac",
        "affiliation": "Faculty of Forensic Sciences, University of Split, Split, Croatia"
      },
      {
        "name": "Petar Projić",
        "affiliation": "International Center for Applied Biological Research, Zagreb, Croatia"
      },
      {
        "name": "Jelena Šarac",
        "affiliation": "Institute for Anthropological Research, Zagreb, Croatia"
      },
      {
        "name": "Vedrana Škaro",
        "affiliation": "International Center for Applied Biological Research, Zagreb, Croatia"
      },
      {
        "name": "Inga Urlić",
        "affiliation": "Faculty of Science, University of Zagreb, Zagreb, Croatia"
      }
    ]
  },
  {
    "title": "Osijek",
    "members": [
      {
        "name": "Marija Hefer",
        "affiliation": "University of Osijek, Faculty of Dental Medicine and Health, Osijek, Croatia"
      },
      {
        "name": "Lucija Kuna Roguljić",
        "affiliation": "University of Osijek, Faculty of Dental Medicine and Health, Osijek, Croatia"
      },
      {
        "name": "Tea Omanović Kolarić",
        "affiliation": "University of Osijek, Faculty of Dental Medicine and Health, Osijek, Croatia"
      },
      {
        "name": "Ana Petrović",
        "affiliation": "University of Osijek, Faculty of Dental Medicine and Health, Osijek, Croatia"
      },
      {
        "name": "Nikola Raguž-Lučić",
        "affiliation": "University of Osijek, Faculty of Dental Medicine and Health, Osijek, Croatia"
      },
      {
        "name": "Martina Smolić",
        "affiliation": "University of Osijek, Faculty of Dental Medicine and Health, Osijek, Croatia"
      },
      {
        "name": "Robert Smolić",
        "affiliation": "University of Osijek, Faculty of Dental Medicine and Health and Medical Center Mursa, Osijek, Croatia"
      },
      {
        "name": "Vice Tomičić",
        "affiliation": "University of Osijek, Faculty of Dental Medicine and Health, Osijek, Croatia"
      },
      {
        "name": "Aleksandar Včev",
        "affiliation": "University of Osijek, Faculty of Dental Medicine and Health, Osijek, Croatia"
      }
    ]
  },
  {
    "title": "Split",
    "members": [
      {
        "name": "Šimun Anđelinović",
        "affiliation": "University Hospital Center, Split, Croatia, School of Medicine and Faculty of Forensic Sciences, University of Split, Croatia"
      },
      {
        "name": "Željana Bašić",
        "affiliation": "Faculty of Forensic Sciences, University of Split, Split, Croatia"
      },
      {
        "name": "Josip Crnjac",
        "affiliation": "Faculty of Forensic Sciences, University of Split, Split, Croatia"
      },
      {
        "name": "Josip Kasum",
        "affiliation": "Faculty of Forensic Sciences, University of Split, Split, Croatia"
      },
      {
        "name": "Ivana Kružić",
        "affiliation": "Faculty of Forensic Sciences, University of Split, Split, Croatia"
      },
      {
        "name": "Livia Slišković",
        "affiliation": "Faculty of Forensic Sciences, University of Split, Split, Croatia"
      },
      {
        "name": "Antonia Zečić",
        "affiliation": "Faculty of Forensic Sciences, University of Split, Split, Croatia"
      }
    ]
  },
  {
    "title": "Rijeka",
    "members": [
      {
        "name": "Nenad Hrvatin",
        "affiliation": "Clinical Hospital Centre Rijeka, Rijeka, Croatia"
      }
    ]
  }
];

export const technicalOrganizer = {
  name: 'PCO e-Tours d.o.o.',
  address: 'Ulica grada Vukovara 5/1, Zagreb, Croatia',
  phone: '+385 1 6176 127',
  email: 'isabs@etours.hr',
};
