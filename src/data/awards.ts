// Award recipients, as listed on isabs.hr/about/awards/ (last updated June 2026).

export type Recipient = { names: string; detail: string };
export type RecipientList = { title: string; recipients: Recipient[] };
export type AwardYear = { year: number; lists: RecipientList[] };

const MSYIA = 'Moses Schanfield Young Investigator Award';
const YIA = 'Young Investigator Award';
const FSA = 'High School Student Future Scientist Award';

export const awardYears: AwardYear[] = [
  {
    year: 2026,
    lists: [
      { title: 'ISABS Brave Heart Award', recipients: [{ names: 'Ella Jovanović', detail: 'Bosnia and Herzegovina' }] },
      {
        title: MSYIA,
        recipients: [
          { names: 'Petar Brlek and Luka Bulić', detail: 'Croatia (AI in Precision Oncology)' },
          { names: 'Petar Todorović', detail: 'Croatia (AI in Precision Medicine: Ethical, Legal, and Social Implications)' },
        ],
      },
      {
        title: FSA,
        recipients: [
          { names: 'Petra Cvitković and Klara Tabak', detail: 'III. Gymnasium, Split, Croatia' },
          { names: 'Martina Kokić', detail: 'Geodetic School Zagreb, Zagreb, Croatia' },
          { names: 'Irina Prša Krunić', detail: 'X. Gymnasium Ivan Supek, Zagreb, Croatia' },
          { names: 'Ana Karla Vodanović', detail: 'XV. Gymnasium, Zagreb, Croatia' },
          { names: 'Elena Weiser', detail: 'I. Gymnasium, Varaždin, Croatia' },
        ],
      },
    ],
  },
  {
    year: 2024,
    lists: [
      {
        title: MSYIA,
        recipients: [
          { names: 'Floor Claessens', detail: 'Denmark (Forensic Genetics)' },
          { names: 'Ivana Domljanović', detail: 'Switzerland (Molecular Diagnostics)' },
          { names: 'Martina Glavan', detail: 'USA (Personalized Medicine)' },
          { names: 'Vilim Molnar', detail: 'Croatia (Personalized Medicine)' },
          { names: 'Illona Uzieliene', detail: 'Lithuania (Molecular Diagnostics)' },
        ],
      },
      {
        title: FSA,
        recipients: [
          { names: 'Dorotea Alaburić', detail: 'II. Gymnasium, Zagreb, Croatia' },
          { names: 'Klara Gnjidić', detail: 'XV. Gymnasium, Zagreb, Croatia' },
          { names: 'Tončica Grubišić and Vita Medić', detail: 'III. Gymnasium, Split, Croatia' },
          { names: 'Sara Polašek', detail: 'School of Natural Sciences Vladimir Prelog, Zagreb, Croatia' },
          { names: 'Domagoj Praljak', detail: 'XV. Gymnasium, Zagreb, Croatia' },
          { names: 'Jan Vlahinić', detail: 'Andrija Mohorovičić High School, Rijeka, Croatia' },
        ],
      },
    ],
  },
  {
    year: 2022,
    lists: [
      {
        title: YIA,
        recipients: [
          { names: 'Elena Essel', detail: 'Germany (Anthropological Genetics)' },
          { names: 'Karlo Miškec', detail: 'Croatia (Epigenetics)' },
          { names: 'Amira Nabil', detail: 'Egypt (Molecular Diagnostics)' },
          { names: 'Vid Matišić', detail: 'Croatia (Pharmacogenomics)' },
          { names: 'Rachelle Turiello', detail: 'USA (Forensic Genetics)' },
        ],
      },
      {
        title: FSA,
        recipients: [
          { names: 'Filip Bulat', detail: 'VII. Gymnasium, Zagreb, Croatia' },
          { names: 'Ante Čolak', detail: 'II. Gymnasium, Zagreb, Croatia' },
          { names: 'Mei Đulabić Chalfe', detail: 'V. Gymnasium, Zagreb, Croatia' },
          { names: 'Robertina Filković', detail: 'V. Gymnasium, Zagreb, Croatia' },
          { names: 'Lucija Glavičić Marović', detail: 'XV. Gymnasium, Zagreb, Croatia' },
          { names: 'Đurđica Kovačić', detail: 'III. Gymnasium, Split, Croatia' },
          { names: 'Nika Adriana Marijanović', detail: 'Classical Gymnasium, Zagreb, Croatia' },
          { names: 'Frane Marušić', detail: 'Jure Kaštelan High School, Omiš, Croatia' },
          { names: 'Nika Miličević', detail: 'V. Gymnasium, Zagreb, Croatia' },
          { names: 'Goran Narančić', detail: 'XV. Gymnasium, Zagreb, Croatia' },
          { names: 'Rea Pešušić', detail: 'Vladimir Prelog Science School, Zagreb, Croatia' },
        ],
      },
    ],
  },
  {
    year: 2019,
    lists: [
      {
        title: YIA,
        recipients: [
          { names: 'Viktoria Dotz', detail: 'The Netherlands (Personalized Medicine)' },
          { names: 'Benjamin Planterose Jiménez', detail: 'The Netherlands (Forensic Genetics)' },
          { names: 'Elena Zavala', detail: 'Germany (Anthropological Genetics)' },
        ],
      },
      {
        title: FSA,
        recipients: [
          { names: 'Božo Bradarić Lisić', detail: 'Vladimir Prelog Science School, Zagreb, Croatia' },
          { names: 'Matea Bürger', detail: 'VII. Gymnasium, Zagreb, Croatia' },
          { names: 'Sara Caktaš', detail: 'XV. Gymnasium, Zagreb, Croatia' },
          { names: 'Angela Kalpić', detail: 'Medical School Split, Split, Croatia' },
          { names: 'Rea Pešušić', detail: 'Vladimir Prelog Science School, Zagreb, Croatia' },
          { names: 'Petar Škrobo', detail: 'M.A. Reljković Gymnasium, Vinkovci, Croatia' },
        ],
      },
    ],
  },
  {
    year: 2017,
    lists: [
      {
        title: YIA,
        recipients: [
          { names: 'Sabriya Syed', detail: 'USA (Personalized Medicine)' },
          { names: 'Goran Josipović and Vladimir Zanki', detail: 'Croatia (Personalized Medicine)' },
          { names: 'Atina Vidaki', detail: 'The Netherlands (Forensic Genetics)' },
          { names: 'Mateja Hajdinjak', detail: 'Germany (Anthropological Genetics)' },
        ],
      },
      {
        title: 'Future Scientist Award',
        recipients: [
          { names: 'Filip Bognar', detail: 'XV. Gymnasium, Zagreb, Croatia' },
          { names: 'Lovro Jančić', detail: 'Karlovac Gymnasium, Karlovac, Croatia' },
          { names: 'Rej Kovačević', detail: 'VII. Gymnasium, Zagreb, Croatia' },
          { names: 'Lara Primorac', detail: 'XV. Gymnasium, Zagreb, Croatia' },
          { names: 'Magda Topić', detail: 'XV. Gymnasium, Zagreb, Croatia' },
          { names: 'Borna Branimir Vuković', detail: 'V. Gymnasium, Zagreb, Croatia' },
        ],
      },
    ],
  },
  {
    year: 2015,
    lists: [
      {
        title: YIA,
        recipients: [
          { names: 'Dora Polšek', detail: 'Croatia (Individualized Medicine)' },
          { names: 'Barbara Zajac', detail: 'Germany (Forensic Genetics)' },
          { names: 'Niraj Rai', detail: 'India (Anthropological Genetics)' },
        ],
      },
    ],
  },
  {
    year: 2013,
    lists: [
      {
        title: YIA,
        recipients: [
          { names: 'Matko Čančer', detail: 'Sweden (Gene therapy)' },
          { names: 'Dora Markulin and Branka Gršković', detail: 'Croatia (Genome-based applications in forensic science)' },
          { names: 'Slavé Petrovski', detail: 'USA (Personalized genomics)' },
          { names: 'Antoinette Westen', detail: 'The Netherlands (Genome-based applications in forensic science)' },
        ],
      },
    ],
  },
  {
    year: 2011,
    lists: [
      {
        title: YIA,
        recipients: [
          { names: 'Rebecca S. Just', detail: 'USA (Genome-based applications in forensic science)' },
          { names: 'Mark Barash', detail: 'Australia (Forensic DNA phenotyping)' },
          { names: 'Renato Polimanti', detail: 'Italy (Molecular anthropology)' },
          { names: 'Martina Smolić', detail: 'Croatia (Molecular therapy)' },
        ],
      },
    ],
  },
  {
    year: 2009,
    lists: [
      {
        title: YIA,
        recipients: [
          { names: 'Chiara Barbieri', detail: 'Germany (Molecular Anthropology)' },
          { names: 'Fernanda Gonçalves', detail: 'Brazil (Individualized Medicine)' },
          { names: 'Pavlo Tatarskyy', detail: 'Ukraine (Individualized Medicine)' },
          { names: 'Antoinette Westen', detail: 'The Netherlands (Forensic Genetics)' },
        ],
      },
    ],
  },
  {
    year: 2007,
    lists: [
      {
        title: YIA,
        recipients: [
          { names: 'Grzegorz Kaczmarczyk', detail: 'Poland (Forensic Genetics)' },
          { names: 'Agnieszka Krzyżańska', detail: 'Poland (Forensic Genetics)' },
          { names: 'Kaye Ballantyne', detail: 'Australia (Molecular Anthropology)' },
          { names: 'Tomislav Domazet-Lošo', detail: 'Croatia (Molecular Anthropology)' },
          { names: 'Coralie Frassati', detail: 'Switzerland (Molecular Anthropology)' },
          { names: 'Taeko Kashima', detail: 'Japan (Molecular Anthropology)' },
        ],
      },
    ],
  },
  {
    year: 2005,
    lists: [
      {
        title: YIA,
        recipients: [
          { names: 'Caroline Round', detail: 'United Kingdom (Forensic Genetics)' },
          { names: 'Tracy Johnson', detail: 'USA (Forensic Genetics)' },
          { names: 'Vedrana Montana', detail: 'USA (Molecular and Cellular Medicine)' },
          { names: 'Mirela Baus Lončar', detail: 'Germany (Molecular and Cellular Medicine)' },
        ],
      },
    ],
  },
  {
    year: 2003,
    lists: [
      {
        title: YIA,
        recipients: [
          { names: 'Robert J. Shelton', detail: 'CO, USA (Forensic Genetics)' },
          { names: 'Chiara Magri', detail: 'Italy (Molecular and Cellular Medicine)' },
        ],
      },
    ],
  },
  {
    year: 2001,
    lists: [
      {
        title: `${YIA} – Forensic Identity Testing: Frontiers in Molecular and Cellular Medicine`,
        recipients: [
          { names: 'Lucia Cifuentes Ovalle', detail: 'Chile' },
          { names: 'Rima Dada', detail: 'India' },
          { names: 'Katja Drobnič', detail: 'Slovenia' },
          { names: 'Anna Gareeva', detail: 'Russia' },
          { names: 'Nguyen Hoai Giang', detail: 'Vietnam' },
          { names: 'Tomasz Kupiec', detail: 'Poland' },
        ],
      },
    ],
  },
];
