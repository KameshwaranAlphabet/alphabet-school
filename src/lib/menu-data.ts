
export interface MenuItemContent {
  subtitle?: string;
  href?: string;
}

export type MenuItem = {
  [key: string]: MenuItemContent | MenuItem[];
};

export const menuData: { menu: MenuItem[] } = {
  "menu": [
    {
      "About aLphabet": [
        {"From our Founder": {}},
        {"Guiding Statements": {}},
        {"Leadership": {"subtitle": "{Write up about all stakeholders}"}},
        {
          "Campuses": [
            {"Palavakkam": {}},
            {"St Mary’s Road": {href: "/about-alphabet/campuses/st-marys-road"}}
          ]
        },
        {
          "Partnerships": [
            {"Accreditation": {}},
            {"Affiliations": {}}
          ]
        }
      ]
    },
    {
      "Pathways": [
        {
          "The International Baccalaureate": [
            {"About IB": {href: "/pathways/the-international-baccalaureate"}},
            {"Kindergarten": {href: "/pathways/kindergarten"}},
            {"Primary Years Programme (PYP)": {href: "/pathways/primary-years-programme-pyp"}},
            {"Middle Years Programme (MYP)": {href: "/pathways/middle-years-programme-myp"}},
            {"Diploma Programme (DP)": {href: "/pathways/diploma-programme-dp"}}
          ]
        },
        {"Arts": {href: "/pathways/arts"}},
        {
          "Learning Support": [
            {"ESL in the PYP": {href: "/pathways/learning-support/in-pyp-esl"}},
            {"Inclusive Support": {href: "/the-alphabet-difference/learning-support/inclusive-support"}},
            {"Academic Guidance": {href: "/pathways/learning-support/academic-guidance"}},
            {"In MYP and DP": {href: "/the-alphabet-difference/learning-support/in-myp-and-dp"}}
          ]
        },
        {"The aLphabet Diploma": {href: "/pathways/the-alphabet-diploma"}}
      ]
    },
    {
      "Enrollment": [
        {"Visit Us": {}},
        {"Process": {}},
        {"FAQs": {href: "/enrollment/have-a-question"}},
        {"Grade Comparison": {}},
        {"Families Relocating": {}}
      ]
    },
    {
      "The aLphabet Difference": [
        {
          "Social-Emotional Learning": [
            {"Life Skills": {}},
            {"Wellbeing & Mental Health": {href: "/the-alphabet-difference/social-emotional-learning/wellbeing-and-mental-health"}},
            {"Values & Ethics": {}}
          ]
        },
        {"Innovation & Technology": {href: "/the-alphabet-difference/innovation-and-technology"}},
        {
          "aLphabet initiatives": [
            {"Student Arts Expo": {href: "/student-life/art-expo"}},
            {"Student-led Performance": {href: "/student-life/student-led-performance"}},
            {"aLphabet Run Club": {href: "/student-life/marathon"}},
            {"Podcast": {href: "/the-alphabet-difference/alphabet-initiatives/podcast"}}
          ]
        },
        {"Sustainability at aLphabet": {}},
        {
          "Service as Action": [
              {"Primary Years Programme": {href: "/the-alphabet-difference/service-as-action/primary-years-programme"}},
              {"Middle Years Programme": {href: "/the-alphabet-difference/service-as-action/middle-years-programme"}},
              {"Diploma Programme": {}}
          ]
        },
        {"Student Internships": {href: "/the-alphabet-difference/student-internships"}}
      ]
    },
    {
      "Student Life": [
        {"Student Leadership": {href: "/student-life/student-union"}},
        {"Athletics": {}},
        {"Sports Day": {}},
        {
            "Performing Arts": [
              {"Annual Day": {href: "/student-life/performing-arts/annual-day"}},
              {"Beyond the Stage": {href: "/student-life/beyond-the-stage"}}
            ]
        },
        {"Investiture Ceremony": {}},
        {"Graduation": {}},
        {"Summer Camps": {}},
        {"After-school Clubs": {}},
        {"Inter-house Competitions": {}},
        {
          "Exhibitions": [
            {"PYPx": {}},
            {"Personal Project": {}},
            {"ToK": {}}
          ]
        },
        {"World Scholars Cup": {}},
        {
          "Beyond the Classroom": [
            {"Primary School Adventures": {}},
            {"Middle and High School Journeys": {}}
          ]
        },
        {"Celebrations of Learning": {}}
      ]
    },
    {
      "University and Beyond": [
        {"University Guidance": {}},
        {"IB Results and University Placements": {}},
        {"SAT Exam Centre": {}},
        {"Internships & Summer School": {}}
      ]
    }
  ]
};
