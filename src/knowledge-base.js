// src/knowledge-base.js
// Extracted from https://raw.githubusercontent.com/burmeister-j/thesis/main/index.html

function stripHtml(str) {
  if (!str) return '';
  return str.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
}

export const knowledgeBase = {
  ephemera: [
    {
      id: "B.1—2",
      title: "Annual Celebration of Swamini Turiyasangitananda",
      meta: "TreePeople's S. Mark Taper Amphitheater, Santa Monica Mountains · August 27, annually",
      body: stripHtml("Flyers from recent years for the annual celebration of the life and devotional music of Swamini Turiyasangitananda Alice Coltrane, held on her birthday. Presented by Surya Botofasina and Carlos Niño. One flyer depicts Botofasina seated on the steps of the Sai Anantam Ashram after its destruction in the 2018 Woolsey Fire. This is the annual gathering to which Niño invited André Benjamin after encountering him at a grocery store—the encounter that produced New Blue Sun (André 3000, 2023)."),
      src: "Botofasina / Niño · TreePeople"
    },
    {
      id: "B.3",
      title: "André 3000, the New Blue Sun tour",
      meta: "The Independent, San Francisco · February 24, 2024",
      body: stripHtml("André 3000 performing on the New Blue Sun tour, photographed by Greg Chow for the San Francisco Chronicle. The researcher attended the Atlanta performance at Center Stage Theater on March 2, 2024."),
      src: "Photograph by Greg Chow · SF Chronicle"
    },
    {
      id: "B.4",
      title: "Rajna Swaminathan's Apertures",
      meta: "Apollo Café, Harlem · December 9, 2023",
      body: stripHtml("Flyer for Rajna Swaminathan's Apertures performance. Featuring ganavya doraiswamy (vocals), Utsav Lal (piano), Miles Okazaki (guitar), Darian Donovan Thomas (violin), Kalia Vandever (trombone), and Hannah Marks (bass). This is the performance the researcher attended at the Apollo Café in Harlem—the encounter referenced in the thesis's opening pages."),
      src: "Apollo Café · Harlem"
    },
    {
      id: "B.5",
      title: "Monument Eternal, second edition",
      meta: "Rough Trade Records, Times Square, NYC · February 6, 2025",
      body: stripHtml("Screenshot of event listing for the celebration of Monument Eternal's second edition. Panel: Ravi Coltrane, Brandee Younger, and Ashley Kahn. Retrieved from Akashic Books."),
      src: "Akashic Books · akashicbooks.com"
    },
    {
      id: "B.6",
      title: "Georgia Anne Muldrow at the Apollo Music Café",
      meta: "Harlem · March 7, 2025",
      body: stripHtml("Georgia Anne Muldrow performing at the Apollo Music Café — described as \"an unscripted night of music that takes the audience on a revolutionary journey through self-love, gratitude and perseverance.\" This is where the researcher learned from Muldrow that she was an initiate of Turiyasangitananda."),
      src: "Photograph by the researcher"
    },
    {
      id: "B.7",
      title: "Cosmic Music: The Celestial Songs of Alice Coltrane",
      meta: "Stern Auditorium / Perelman Stage, Carnegie Hall · May 16, 2025",
      body: stripHtml("Featuring Ravi Coltrane, Flying Lotus, Brandee Younger—playing Alice's recently restored harp, originally a gift from John Coltrane in 1967—and Michelle Coltrane leading the Sai Anantam Devotional Ensemble. World premiere orchestral arrangements of Alice Coltrane compositions. The first time Ravi, Flying Lotus, and Michelle appeared onstage together. Culminating event of the Year of Alice. The title pays homage to Alice's 1968 Cosmic Music performance at the same venue."),
      src: "@thecoltranehome · Instagram"
    },
    {
      id: "B.8",
      title: "ganavya · Daughter of a Temple",
      meta: "LEITER, 2024",
      body: stripHtml("ganavya shared a copy of Monument Eternal with the researcher via Instagram in December 2023—an act of care from a stranger that [re]opened the field-orientation from which this thesis proceeds. Her album Daughter of a Temple (LEITER, 2024) gathers thirty artists across spiritual jazz and Tamil devotional tradition for a recording session that began with the washing of the others' feet."),
      src: "The New York Times · November 20, 2024"
    },
    {
      id: "B.9",
      title: "Shabaka Hutchings, on kalimba",
      meta: "Instagram · February 14, 2026",
      body: stripHtml("\"For Alice Coltrane, because the energy flow teachings that live through her music are needed more than ever...\" Hutchings—a dear friend of ganavya's, who has spoken of his friendship as having carried her through difficult seasons—produced her like the sky I've been too quiet (Native Rebel, 2024) and plays clarinet on Daughter of a Temple. Here, playing kalimba in a private devotional setting. The kinship network sounding through informal infrastructure, care before content."),
      src: "@shabakahutchings · Instagram"
    },
    {
      id: "B.10",
      title: "Planetarium · Carlos Niño & Friends",
      meta: "Ridgewood, Queens · April 4, 2026",
      body: stripHtml("Carlos Niño & Friends featuring Marshall Allen (101, Sun Ra Arkestra), Darius Jones, and Austin Williamson. \"A deep listening event with a high fidelity sound system in a private loft... we invite you to bring pillows, blankets, sleeping bags and anything else you need to get comfortable, while live musicians and DJs create a landscape for exploring the inner cosmos.\" This is the room where Niño crossed the floor, shook the researcher's hand, and said: \"The story... and now, you're here.\""),
      src: "Carlos Niño & Friends"
    },
    {
      id: "B.11",
      title: "The Sound of Ourselves",
      meta: "Vale of Cashmere, Prospect Park, Brooklyn · August 9, 2025",
      body: stripHtml("Surya Botofasina & A Space for Sound, powered by Karlala Soundsystem. During the gathering, Botofasina shared that he had once slept on the benches in this same Vale—unhoused, in the grip of addiction. The researcher and Botofasina connected more deeply that afternoon over a shared experience of substance abuse and recovery. The site of the wound had become the site of the teaching."),
      src: "A Space for Sound"
    },
    {
      id: "B.12",
      title: "Simone Weil in a Window",
      meta: "80 Washington Place (NYU), facing Washington Square Park · Spring 2025",
      body: stripHtml("In the second semester, in the midst of concerted research, the researcher discovered Weil's work and its resonance with Coltrane's frameworks. The following Monday, in an impromptu office visit, a professor from the first semester—upon hearing about the Weil-Coltrane convergence—shared that her parents, like Alice, had been devotees of Swami Satchidananda. Walking through the park after the meeting, the researcher looked up and saw this: Weil's face, eyes closed, presencing from a window of the program's own building."),
      src: "Photograph by the researcher"
    },
    {
      id: "B.13",
      title: "Ami Taf Ra · The Prophet & The Madman",
      meta: "Brainfeeder, 2025 · Japanese record store",
      body: stripHtml("The promotional banner reads 「現代のAlice Coltrane?!」—\"A modern-day Alice Coltrane?!\"—placing her directly in the lineage. Produced and co-written by her life partner Kamasi Washington. The network the thesis traces—Coltrane through Botofasina, Niño, André, Doraiswamy, Hutchings, Williams—runs through Washington too, and the Japanese press prices it before the American scholarly apparatus does."),
      src: "@amitaframusic · October 27, 2025"
    },
    {
      id: "B.14",
      title: "Ami Taf Ra · Live Debut",
      meta: "Blue Note, New York City · 2025",
      body: stripHtml("Ami Taf Ra debuting The Prophet & The Madman live."),
      src: "Photograph by the researcher"
    },
    {
      id: "B.15",
      title: "Divine Revelations",
      meta: "Philosophical Research Society, LA · August 23, 2025",
      body: stripHtml("The Coltrane Home, the Philosophical Research Society, and dublab present Divine Revelations: The Eternal Voice of Alice Coltrane Turiyasangitananda. Eternity's Pillar Ashram and Video Installation; Sai Anantam Devotional Ensemble Live + Black Journal screening. Preceded by An Oral History of Alice Coltrane, presented by Michelle Coltrane—Alice's firstborn, born in Paris in 1960. dublab—the LA freeform radio collective of which Carlos Niño was a founding DJ—co-presenting."),
      src: "@philosophical_research_society"
    },
    {
      id: "B.16",
      title: "Deeper · Atrium, Queens Museum",
      meta: "Queens, NYC · October 18, 2025",
      body: stripHtml("Carlos Niño / Charanjot Kaur / Surya Botofasina. Presented by withoutSHAPEwithoutFORM. Nep Sidhu's caption: \"New York People's!! JOURNEY OF THE MIND...\" This is the room where the researcher met Deep Kailey, who introduced the withoutSHAPEwithoutFORM network from which Total Response, the Wellin Museum recording, and Awakened by the Unstruck follow."),
      src: "@nepsidhu · October 15, 2025"
    },
    {
      id: "B.17",
      title: "Total Response · A Concert in Simran",
      meta: "Wellin Hall, Hamilton College, Clinton, NY · March 7, 2026",
      body: stripHtml("Nirbhai (Nep) Singh Sidhu / withoutSHAPEwithoutFORM. Carlos Niño, Surya Botofasina, Austin Williamson, Michael Alvidrez, with special guests Ishmael Butler, Angel Bat Dawid, and 'Koi' Voicing Simran. The practice was professionally recorded for the forthcoming 2027 exhibition Awakened by the Unstruck—the unstruck sound made materially accessible as museum infrastructure."),
      src: "withoutSHAPEwithoutFORM"
    },
    {
      id: "B.18",
      title: "Cosmic Music · Book Event",
      meta: "NYU Bobst Library · March 24, 2026",
      body: stripHtml("Cosmic Music: The Life, Art & Transcendence of Alice Coltrane—book event with Andy Beta, Jenn Pelly, Tulsi Reynolds, and Brandee Younger. Beta named the limit of his biographical project from the stage—the limit that is precisely where this thesis lives. Tulsi Reynolds, who played tamboura on Coltrane's Journey in Satchidananda, made eye contact with the researcher and smiled, nodding in recognition."),
      src: "Da Capo Press / White Rabbit · 2026"
    },
    {
      id: "B.19",
      title: "Doja Cat at the Sai Anantam Ashram",
      meta: "Luaka Bop, 2017 · retrieved April 2026",
      body: stripHtml("Doja Cat (Amala Ratna Zandile Dlamini)—one of the most commercially dominant pop artists of the 2020s—lived at the Sai Anantam Ashram as a child. She appears on the cover of World Spirituality Classics Vol. 1: The Ecstatic Music of Alice Coltrane Turiyasangitananda (Luaka Bop, 2017), to the right of Alice, in a pink dress. The transmission's reach into mainstream pop culture is not a metaphor for cultural diffusion; it is a biographical fact that the reception apparatus has not yet learned to read."),
      src: "Luaka Bop · Instagram"
    },
    {
      id: "B.20",
      title: "Alice Coltrane: Monument Eternal",
      meta: "Hammer Museum at UCLA · February 9 – May 4, 2025",
      body: stripHtml("A major multimedia exhibition taking its name from her 1977 book, featuring archival materials—handwritten correspondence, unreleased audio, rarely seen video—alongside works by nineteen contemporary artists including Rashid Johnson, Cauleen Smith, and Martine Syms. Three thematic sections: Sonic Innovation, Spiritual Transcendence, Architectural Intimacy. Turiya Rising weekly performance series on a stage designed by GeoVanna Gonzalez."),
      src: "Photo: Joshua White · Hammer Museum"
    },
    {
      id: "B.21",
      title: "The Year of Alice",
      meta: "John & Alice Coltrane Home · 2024–2025",
      body: stripHtml("Inaugural presentation re-positioning Alice Coltrane's legacy as musician, composer, and spiritual leader: catalog reissues including The Carnegie Hall Concert (1971); an Alonzo King LINES Ballet world premiere choreographed to Journey in Satchidananda; the Monument Eternal exhibition at the Hammer; a Kirtan ceremony at the Integral Yoga Institute; and a culminating Carnegie Hall concert. The Year also saw the restoration of Alice's original harp—gifted by John shortly before his passing—to peak condition by Lyon & Healy. It is on loan to Brandee Younger, who plays it today."),
      src: "thecoltranehome.org/year-of-alice"
    },
    {
      id: "F.1",
      title: "Bernhard Leitner · Räumliche Spaltungen eines Akkordes",
      meta: "Spatial Splittings of a Chord · from the Sound Cube (TON-WÜRFEL) series",
      body: stripHtml("Reproduced in Groys, 2008. The rigid geometry of the spatial grid as figure for the institutional reception apparatus the transmission propagates through and exceeds."),
      src: "Figure 1 · Methodologies"
    },
    {
      id: "F.2",
      title: "Peter Wessel Zapffe, climbing",
      meta: "University of Oslo's Aula · Uniforum, 2024",
      body: stripHtml("Zapffe engaged in the ironic play of verticality, climbing one of the pillars of the University of Oslo's Aula. The Norwegian philosopher of \"the last messiah,\" whose anti-natalist diagnosis of human consciousness frames the thesis's account of psychocarceral enframement and the existential terror that fugitive resonance interrupts."),
      src: "Figure 2 · Methodologies"
    },
    {
      id: "F.4",
      title: "Deeper · Flyer",
      meta: "Queens Museum · October 2025",
      body: stripHtml("Flyer for the Deeper event—deep listening evening and opening night of withoutSHAPEwithoutFORM's Journey of the Mind exhibit, Queens Museum, October 2025. Design by Nirbhai (Nep) Singh Sidhu. Retrieved from Surya Botofasina's Instagram."),
      src: "Figure 4 · Case Study Two"
    },
    {
      id: "F.5",
      title: "Brandon Lopez at the People's Forum",
      meta: "NYC · November 7, 2025",
      body: stripHtml("Brandon Lopez performing at the People's Forum. Fred Moten's voice arrives through the phone clipped to the microphone stand. Photograph by the researcher. The break, in Moten's formulation, names the site at which Black musical practice performs \"a cutting and abundant refusal of closure\"—the philosophical anchor for the thesis's \"holding-open the break\" praxis."),
      src: "Figure 5 · Case Study Three"
    },
    {
      id: "F.6",
      title: "ganavya doraiswamy · Instagram",
      meta: "March 3, 2026",
      body: stripHtml("One frame of a lengthy post from ganavya doraiswamy, Instagram, March 3, 2026."),
      src: "Figure 6 · [In]Con-Clusion"
    },
    {
      id: "F.7",
      title: "Nirbhai (Nep) Singh Sidhu · metalwork sculpture",
      meta: "Wellin Museum, Clinton, NY · March 2026",
      body: stripHtml("On stage during Total Response practice. Photograph by the researcher. That it will arrive in a museum as physical architecture—sound organized by cosmological practice, the technical object and the cosmic order individuating together—is cosmotechnics made material."),
      src: "Figure 7 · [In]Con-Clusion"
    },
    {
      id: "F.8",
      title: "listens to alice coltrane once",
      meta: "Meme · @deepcutsrecordstore, Instagram · March 5, 2026",
      body: stripHtml("Scored to Alice Coltrane's Journey in Satchidananda (feat. Pharoah Sanders). Re-shared by @alicecoltraneofficial (the estate) and Flying Lotus (Steven Ellison, Alice's great-nephew). Commented on by Matana Roberts, AACM-lineage composer and saxophonist: \"all it takes 💐.\" Bobby Hill character, King of the Hill (20th Television, 1997–2010)."),
      src: "Figure 8 · [In]Con-Clusion"
    }
  ],

  discography: [
    {
      id: "01 · 1938",
      title: "Lead Belly · Scottsboro Boys",
      meta: "Smithsonian Folkways Recordings",
      body: stripHtml("The 1938 recording in which Huddie Ledbetter delivers the spoken afterword that names the survival instruction: \"best stay woke, keep their eyes open.\" A protest song for nine Black teenagers falsely accused of rape in Alabama. The phrase carries a longer history than any single carrier—the call to remain conscious in the face of material danger inseparable from the call to remain conscious at all."),
      src: "Smithsonian Folkways · disc 1 of 5"
    },
    {
      id: "02 · 1963",
      title: "John Coltrane · Alabama",
      meta: "Live at Birdland · Impulse! Records",
      body: stripHtml("Coltrane shaped the saxophone's rhythmic cadence from the flow of Dr. Martin Luther King Jr.'s eulogy following the 16th Street Baptist Church bombing in Birmingham—the attack that claimed the lives of Addie Mae Collins, Cynthia Wesley, Carole Robertson, and Carol Denise McNair. A spoken prayer hidden inside the instrument's voice."),
      src: "Impulse! Records · 1963"
    },
    {
      id: "03 · 1965",
      title: "John Coltrane · A Love Supreme",
      meta: "Impulse! Records",
      body: stripHtml("The four-movement suite. Coltrane's offering of gratitude for his deliverance from heroin addiction—a prayer on the boundless potential of vibrational reality, on the unity of all things in God. He wove the words of the Psalm poem into the saxophone's melodic line, a spoken prayer hidden inside the instrument's voice, legible only when the liner notes revealed what the horn had been saying all along."),
      src: "Acknowledgement · Resolution · Pursuance · Psalm"
    },
    {
      id: "04 · 1970",
      title: "Alice Coltrane · Ptah, the El Daoud",
      meta: "Impulse! Records",
      body: stripHtml("Includes Turiya and Ramakrishna, the case study one composition. Alice on piano (1, 2, 4) and harp (3); Pharoah Sanders on tenor saxophone, alto flute, bells; Joe Henderson on tenor and alto flute; Ron Carter on double bass; Ben Riley on drums."),
      src: "Ptah · Turiya and Ramakrishna · Blue Nile · Mantra"
    },
    {
      id: "05 · 1972",
      title: "John Coltrane · Infinity",
      meta: "Impulse! Records · produced by Alice Coltrane",
      body: stripHtml("Combining Alice's original compositions with sessions from her recently deceased husband. The release was read by critics as disrespectful and demeaning to his memory, rather than as the shared boundary-dissolving practice that John himself had deployed throughout his career. The reception apparatus could not hear a Black woman as co-author of a shared cosmic project. It could only hear a widow handling property."),
      src: "Peace on Earth · Living Space · Joy · Leo"
    },
    {
      id: "06 · 1972",
      title: "Alice Coltrane · World Galaxy",
      meta: "Impulse! Records",
      body: stripHtml("Recorded at Record Plant NYC, 1971. Includes Swami Satchidananda's spoken introduction—\"Love is the beginning. Love is the continuation. And Love is the end\"—and Alice's reverent re-rendering of John's A Love Supreme."),
      src: "My Favorite Things · Galaxy In Satchidananda · A Love Supreme"
    },
    {
      id: "07 · 1974",
      title: "Devadip Carlos Santana & Turiya Alice Coltrane · Illuminations",
      meta: "Columbia Records",
      body: stripHtml("The album the 15-year-old researcher was directed to start with by a stranger on Soulseek. Composed to Columbia's commercial chagrin. The first-fruit of the spiritual and musical mentorship Alice maintained with Santana during his Sri Chinmoy discipleship years."),
      src: "Angel of Air · Bliss: the Eternal Now · Illuminations"
    },
    {
      id: "08 · 2017",
      title: "Alice Coltrane · Glorious Chants (Ashram Recordings)",
      meta: "Avatar Book Institute · 1995 / Luaka Bop · 2017",
      body: stripHtml("Private-press cassettes from the Sai Anantam Ashram, first publicly released as World Spirituality Classics Vol. 1: The Ecstatic Music of Alice Coltrane Turiyasangitananda. Alice on vocals, organ, Oberheim OB-8 synthesizers, and harp. The Sai Anantam Singers on vocals."),
      src: "Om Rama · Journey to Satchidananda · Rama Katha"
    },
    {
      id: "09 · 2004",
      title: "Alice Coltrane · Translinear Light",
      meta: "Impulse! Records",
      body: stripHtml("Alice's return-to-secular-recording album, produced by Ravi Coltrane. Alice on piano, Wurlitzer organ, and synthesizer; Ravi on tenor and soprano saxophones; Oran Coltrane on alto saxophone; Charlie Haden and James Genus on bass; Jack DeJohnette and Jeff \"Tain\" Watts on drums; the Sai Anantam Ashram Singers on vocals."),
      src: "Sita Ram · Translinear Light · Crescent · Leo"
    },
    {
      id: "10 · 2008",
      title: "Erykah Badu · Master Teacher Medley",
      meta: "New Amerykah Part One (4th World War) · Universal Motown",
      body: stripHtml("Originally composed by Georgia Anne Muldrow for Sa-Ra Creative Partners in 2005. Muldrow's original lyric was \"I'd stay woke\"—conditional, aspirational. Badu sang it as \"I stay woke\"—declarative, present tense. The conditional became the declarative. The phrase carried a longer history than any single carrier; Muldrow first heard it from saxophonist Lakecia Benjamin at the New School."),
      src: "Universal Motown · 2008"
    },
    {
      id: "11 · 2016",
      title: "Elder Ones · Holy Science",
      meta: "Northern Spy Records",
      body: stripHtml("Four extended movements named for the four yugas. Dvapara Yuga (For Eric Garner). The avant-garde devotional lineage extending into the contemporary moment."),
      src: "Sathya · Treta · Dvapara · Kali Yuga"
    },
    {
      id: "12 · 2023",
      title: "André 3000 · New Blue Sun",
      meta: "Epic Records",
      body: stripHtml("The ambient flute album. Track titles as diaristic koans: \"I Swear, I Really Wanted to Make a 'Rap' Album but This Is Literally the Way the Wind Blew Me This Time.\" The recording the researcher heard on the leaked flight, weeks before Apertures. It was not what i expected. It was a calming and centering sonic contemplation."),
      src: "Carlos Niño & Friends · production network"
    },
    {
      id: "13 · 2023",
      title: "Rajna Swaminathan · Apertures",
      meta: "Commissioned by Chamber Music America's New Jazz Works Program",
      body: stripHtml("Co-produced by ganavya doraiswamy. Featuring Surrender is Easier Said Than Done, lyrics by Swaminathan, sung by ganavya. Ingrid Monson—whose framework for jazz improvisation as interaction grounds this thesis's methodology—served as advisor on Swaminathan's doctoral dissertation at Harvard."),
      src: "Funded by the Doris Duke Charitable Foundation"
    },
    {
      id: "14 · 2024",
      title: "ganavya · daughter of a temple",
      meta: "LEITER",
      body: stripHtml("Thirty artists across spiritual jazz and Tamil devotional tradition. The recording session began with the washing of the others' feet. Featuring esperanza spalding, Vijay Iyer, Immanuel Wilkins, Shabaka Hutchings, Charles Overton, Peter Sellars, and IONE. Includes the four-part A Love Supreme with contributions from Ishmael Wadada Leo Smith, Peter Sellars, Alice Coltrane, and IONE."),
      src: "NYT · November 20, 2024"
    }
  ],

  passages: [
    {
      id: "note-on-text",
      title: "Note on the Text",
      paragraphs: [
        stripHtml("The lowercase i throughout this thesis is a deliberate methodological commitment, not a typographical inconsistency—a visual-conceptual resistance to what Donna Haraway (1988) names the [G]od trick of disembodied, sovereign authorship. Bracket-hyphen poetics break words open at the sites where their generative possibilities live. The prose-poetic register the thesis sustains throughout is grounded across five converging methodological traditions—phenomenology, qualitative methodology, media studies historiography, decolonial feminist philosophy, and Black feminist poetics—as the chapter on methodology articulates at length. Two appendices follow the body of the thesis: Textual Retentions gathers expanded primary texts the thesis engages; Fugitive Ephemera gathers materials from the transmission's contemporary circulation in non-linear arrangement. Unless otherwise noted in the body text, the appendices are offered as companion traces the reader may enter on their own terms.")
      ]
    },
    {
      id: "looking-glass",
      title: "Into the Looking-Glass: Early Oughts [Con]Vexation",
      paragraphs: [
        stripHtml("i discovered Alice Coltrane's music through a pirated fiber-optic cable connection. At 15, contemplating a request from my father—who had just buried his own mother—to learn Santana's \"Soul Sacrifice\" for his future wake, i stumbled into a peer-to-peer anomaly on Soulseek. A stranger, bypassing the bandwidth constraints of my 56k modem, shared their T1 connection to transfer Santana's entire discography instead—but with a specific directive: \"Start with Illuminations.\" This was not a work of the rock star Santana but rather of a given-name, Devadip—the spiritual comrade of Alice Coltrane, with whom he had composed the movements to his label's chagrin. i was not studying a genre. i was being initiated into a sonic lineage through a stranger's generosity and my father's mortality. The transmission had begun before i had any framework to receive it. In later years, John Coltrane's \"Psalm\"—the final movement of A Love Supreme—hung on the wall of my bedroom. The poem was itself Coltrane's offering of gratitude for his own deliverance from heroin addiction—a prayer on the boundless potential of vibrational reality, on the unity of all things in God. He had woven the words of the poem into the saxophone's melodic line, a spoken prayer hidden inside the instrument's voice, legible only when the liner notes revealed what the horn had been saying all along. i had placed those words on my wall in the early days of recovery from the same affliction—not as decoration but as a reminder of the gratitude i have for every day i experience in a life after death. i had discovered Alice's music before i ever understood the full breadth of John's. The transmission had been sounding in my house before i had sensed its voice.")
      ],
      footnotes: {
        "1": "Soulseek is a peer-to-peer file-sharing application launched in 2001, used primarily for the exchange of music files. Its architecture relies on direct user-to-user transfer—the same relational infrastructure through which the transmission this thesis traces has always propagated.",
        "2": stripHtml("Devadip: from the Sanskrit deva (god, divine) and dīpa (lamp, light)—\"the lamp, light, and eye of God.\" Carlos Santana received the name from guru Sri Chinmoy in October 1972 and was a disciple from 1972 to 1981, recording three albums under the name Devadip Carlos Santana: Illuminations with Turiya Alice Coltrane (1974), Oneness: Silver Dreams, Golden Reality (1979), and The Swing of Delight (1980). Though Alice Coltrane was not herself a Chinmoy disciple, she and Santana maintained a concurrent spiritual and musical mentorship during this period, and Illuminations—composed to the Columbia label's commercial chagrin—stands as the first-fruit of that collaboration."),
        "3": "Coltrane had deployed a similar technique in \"Alabama\" (1963), shaping the saxophone's rhythmic cadence from the flow of Dr. Martin Luther King Jr.'s eulogy following the 16th Street Baptist Church bombing in Birmingham—the attack that claimed the lives of Addie Mae Collins, Cynthia Wesley, Carole Robertson, and Carol Denise McNair."
      }
    },
    {
      id: "thesis-statement",
      title: "Thesis Statement: Always-Already Part-of-It",
      paragraphs: [
        stripHtml("This thesis argues that Alice Coltrane Turiyasangitananda's musicoanagogical practice enacts a phronetic technology of sensorium [re]attunement: a living transmission the case studies demonstrate through the researcher's initiated subjectivity and trace through ethnographic field-orientation in New York City's contemporary avant-garde scene(s). Her recordings, devotional practice, and ashram infrastructure function as nodal entry points into a transmission that exceeds any single artifact. The question this work pursues is not what Coltrane's praxis is but what it does—what forms of encounter, recognition, and collective becoming it continues to activate in bodies and communities that receive it as transmission rather than as commodity."),
        stripHtml("Existing scholarship has approached Coltrane's work biographically and musicologically (Berkman, 2010), within Black women's mystical-utopian lineage (brown, 2021), through Afrofuturist sonic experimentation (Eshun, 1998), and within the type of cultural-historical synthesis the Year of Alice's lionization-project has occasioned (Beta, 2026). Michael Gallope's The Musician as Philosopher (2024)—published after this thesis's research question had already been formulated—has most directly opened the philosophical reading the present thesis extends, situating Coltrane within a postwar New York vernacular avant-garde whose musicians (alongside David Tudor, Ornette Coleman, the Velvet Underground, Patti Smith, Richard Hell) were resistant philosophers operating at the threshold of music's ineffability."),
        stripHtml("This thesis joins Gallope's reading and extends it into a register his framework leaves underdeveloped. Where Gallope reads Coltrane's music as a novel mobilization of ineffability—an alchemy that interpellates listeners with desire for a transcendence that would \"forever appear beyond the capacities of description\"—this thesis acknowledges the ineffable-transcendent dimension and joins a broader contemporary scholarship in reading Coltrane's praxis as also a sustained translation of immanence: the cultivation of a present-tense, embodied, collectively-trained sensorium for which the divine is not just transcendent-as-elsewhere but also immanent-as-here, available to a body and a community trained to register vibratory reality at the threshold where conceptual capture begins. Presencing consciousness, the term this thesis develops to name what Coltrane's practice cultivates, names these immanent aspects of a non-dual register: not the transcendent that exceeds description, but the present that exceeds capture by the conceptual apparatus a body has been trained to bring to it.")
      ]
    },
    {
      id: "biographical-ground",
      title: "Biographical Ground: Alice Coltrane Turiyasangitananda",
      paragraphs: [
        stripHtml("This journey begins in Detroit on August 27, 1937—Alice was the fifth and youngest child of Solon and Ann McLeod, a family rooted in the Black church and the Detroit musical life that surrounded it. Solon drove a truck; Ann kept the household; the family worshipped at a Baptist parish where Alice would become the church pianist, starting Classical piano lessons at age seven. The McLeod home stood a few doors from a young Berry Gordy, whose Motown Records would later sound from the same neighborhood where Alice was learning her first chords. By adolescence she was already working in the Detroit scene as a serious pianist, and her formative apprenticeships unfolded alongside the musicians shaping postwar American music from the city's clubs—among them Tommy Flanagan and Bennie Maupin, and especially the pianist Barry Harris, whose devotion to Bud Powell's harmonic vocabulary made him both the city's most authoritative Powell adept and Alice's informal mentor through these years."),
        stripHtml("She married vocalist Kenneth \"Kenny\" Hagood in 1959, and the two soon sailed for Paris. Once there, Alice sought out the pianist whose playing had shaped her own from the beginning—Bud Powell himself, then living in semi-exile at the Hôtel La Louisiane in Saint-Germain-des-Prés. On a spring night in 1960, she was in the audience at the Olympia Theatre when the Miles Davis Quintet played Paris on its European tour, with John Coltrane holding down the tenor chair. Something in what she heard that night began to move her toward a music she could sense but could not yet name."),
        stripHtml("By 1965, Alice had replaced McCoy Tyner as pianist in the John Coltrane Quartet. The brief, incandescent period that followed produced some of the most uncompromising music of either of their careers. Their shared practice was devotional as much as musical, drawing on Vedanta, Sufism, and the writings of Paramahansa Yogananda, J. Krishnamurti, and the Sufi master Hazrat Inayat Khan, whose Mysticism of Sound and Music had reached John through Sun Ra."),
        stripHtml("John died on July 17, 1967. Alice was thirty, a widow with four children, and the jazz establishment had already begun sorting her into the role of keeper-of-his-archive. She received formal initiation from Swami Satchidananda along with the religious name Turiyasangitananda, meaning \"the highest song of God\". In the early 1980s she relocated her growing community to 48-acres in the Santa Monica Mountains, near Agoura Hills, and gave the site its name: Sai Anantam Ashram."),
        stripHtml("She ascended on January 12, 2007, in Los Angeles. The word ascension, rather than death or passing, is the word the ashram community uses, and it is the word this thesis adopts: the Swamini's ascension names the continuation of her practice into a register the genre of Man (Wynter, 2003) cannot read.")
      ]
    },
    {
      id: "autobiographical-figuration",
      title: "Autobiographical Figuration: [Trans]Missive Entries",
      paragraphs: [
        stripHtml("i had traveled to New York once before, in November 2023—i flew back to Florida on November 17, the day André 3000's New Blue Sun was released and listened to it on repeat in the cabin for the length of the flight home. A few weeks later, in December 2023, i was navigating a season of compounding losses: my maternal grandfather's death, an intimate relationship severed without warning, a close friend in acute crisis. The algorithm had delivered Rajna Swaminathan's Apertures to my feed earlier that year, and a one-off concert of the album at the Apollo Café in Harlem drew me back to the city i had just returned from visiting. What i encountered at the Apollo Café was a profoundly moving embodiment of care, communal grieving, and healing."),
        stripHtml("By the next summer, i had moved to NYC to start grad school. On February 6, 2025, at Rough Trade Records in Times Square, i attended the public celebration of Monument Eternal's second edition, some forty-eight years after its initial publication. The personal and the institutional had converged—because they share a substrate."),
        stripHtml("After the panel, i found my way to Ravi Coltrane and told him that his father's openness about addiction—that prayer of gratitude woven into the saxophone's voice—had helped carry me through my own. Ravi's face changed. He took my hand and held it and thanked God for my healing. The transmission the Psalm had carried into my bedroom in Florida had completed its arc, twenty years on, in his hand around mine in a record store in Times Square."),
        stripHtml("i write this thesis on Lenape land—the territory from which the Stockbridge-Munsee Band of Mohican Indians, of whom i am kin, were dispossessed through genocide."),
        stripHtml("This work names what it resists: psychocarceral enframement—the condition in which the subject becomes the mason of their own perceptual enclosure, building with scripts inherited below the threshold of conscious awareness.")
      ]
    },
    {
      id: "methodologies-opening",
      title: "Methodologies",
      paragraphs: [
        stripHtml("This chapter, unconventionally, precedes the literature review. The five methodological traditions that converge here first—phenomenology, qualitative methodology, media studies historiography, decolonial feminist philosophy, Black feminist poetics—each argue that the register and relational-ethical commitments of inquiry are not separable from what an inquiry can come to know; they constitute the conditions under which literature becomes legible as literature-for-this-practice rather than as a neutral field."),
        stripHtml("This thesis asks what Alice Coltrane Turiyasangitananda's practice does—how it operates, what conditions of being-with[out] and -there/here it makes possible, and how that possibility remains operative in the present. The research question is oriented toward phronesis—practical wisdom as contingently uncodifiable, recognized only in the particular (Kristjánsson & Fowers, 2024) as transmission."),
        stripHtml("Agamben (2009) provides the methodological correlate to this orientation. His account of the paradigm—a form of knowledge that proceeds from singularity to singularity, neither inductively from particulars to universals nor deductively from universals to particulars—names the logic by which Coltrane's practice functions in this investigation (pp. 31–32). She is a singular case whose intelligibility radiates laterally, making visible a field of phenomena—presenced consciousness, co-constitutive knowledge generation, and the holding-open of the break—that no general theory could have predicted.")
      ]
    },
    {
      id: "psychocarceral-enframement",
      title: "Psychocarceral Enframement",
      paragraphs: [
        stripHtml("The condition against which Coltrane's praxis is presenced as counter-action has a diagnostic lineage worth naming on its own terms. Peter Wessel Zapffe (1933/2004) argues that human consciousness, in its over-evolved state, generates a surplus of awareness that the organism cannot metabolize. Zapffe identifies four mechanisms through which the suppression operates—isolation, attachment, diversion, sublimation—and names isolation as the one most consequential for daily social life: \"universal, unwritten agreements to conceal our existential condition from one another.\""),
        stripHtml("Douglas Hofstadter's (2007) account of the strange loop—the I as a self-referential pattern, self-monitoring and self-modifying in a feedback relation with its own emergent activity—names its own pathological mode: the selective neglect through which a self-representing system refuses certain classes of self-representation to preserve a coherent \"Cartesian Ego,\" a false solidification the loop secures at the cost of what it could otherwise admit."),
        stripHtml("These three registers—existential (Zapffe), formal (Hofstadter), cultural (Adorno)—partially-compose what this thesis names psychocarceral enframement: the condition in which the surplus of consciousness is continuously domesticated by architectures of legibility, productivity, and coherent self-presentation that operate below the threshold of deliberation.")
      ]
    },
    {
      id: "reasonance",
      title: "Reasonance",
      paragraphs: [
        stripHtml("Veit Erlmann (2010) names the historical severance that the traditions assembled above variously work to repair: the Enlightenment's suppression of resonance—the joining of reason and resonance in a single concept of personhood—in favor of a reason purified of the body's acoustic participation in the world. \"While reason implies the disjunction of subject and object,\" Erlmann writes, \"resonance involves their conjunction\" (p. 10). Reasonance is the register that Enlightenment epistemology foreclosed, and its recovery is the methodological stake of bringing the interlocutors of this chapter into relation rather than into subordination.")
      ]
    },
    {
      id: "awakened-by-the-unstruck",
      title: "Awakened by the Unstruck",
      paragraphs: [
        stripHtml("Hazrat Inayat Khan's The Mysticism of Sound and Music (1923/1996) presents at cosmological register a grounding analogous to Moten's phonic materiality—the cosmology from which Coltrane drew much of her vocabulary for the relation of sound to manifestation. Khan's central claim is ontological and unqualified: \"The whole system of Hindu religion and philosophy is based on the science of vibration and is called Nada Brahma, Sound-God.\" Creation, for Khan, is vibration cohering into form under the registers of sensorial reading—first audible, then visible."),
        stripHtml("Khan distinguishes audible sound from the universal sound of which audible sound is the descent. \"The material sound of instruments, or of the voice produced by the human organs of sound, is really the outcome of the universal sound of the spheres which can only be heard by those in tune with it. This state is called anahad nada by Yogis, and sawt-e-sarmad by Sufis.\" The drone practices of Hindustani and Sufi devotional music—tanpura, shruti box, long pedal tones in religious song—are the technologies through which audible sound is held in continuous contact with the unstruck ground from which it descends."),
        stripHtml("Eric Dolphy named the same condition from inside the practice. In an April 1964 interview: \"When you hear music after it's over, after it's over, it's gone in the air, you can never capture it again, so it's pure creation.\" He is naming the impossibility of capture as the structural condition that makes the music creative in the first place. What exceeds the artifact is not its loss but its generativity.")
      ]
    },
    {
      id: "chapter-one-part-i",
      title: "Chapter One, movement i: Monument Eternal",
      paragraphs: [
        stripHtml("Monument Eternal opens with a dedication rather than a thesis. It offers no argument. It makes no methodological claim. It is an act of devotion, and the direction of determination this case study follows is established in the opening gesture: Alice Coltrane Turiyasangitananda's philosophical vocabulary was generated from within a practice of revelation, austerity, and direct encounter with what she names Absolute Consciousness."),
        stripHtml("Coltrane opens Monument Eternal at the atomic level. She describes the atom as a miniature universe containing within itself the same characteristics as a solar system—a play on magnetism and harmony. Within each particle of atomic energy, she locates an irreducible order of Absolute Consciousness. From this atomic foundation she moves to the fires of tapas—the voluntary austerities through which the practitioner is purified for contact with the Supreme."),
        stripHtml("What emerges on the other side of tapas is an [un]condition(ing) rather than a concept. Coltrane names it Absolute, Manifested Formlessness—a pure consciousness in which one functions within and beyond the smallest atom. This is the condition the thesis has named presencing consciousness: the carrying of traces of the experience of the Absolute back through trans-material modes of being—sound, pedagogy, written transmission, communal recordings."),
        stripHtml("Coltrane provides the archival technology for this presencing in her account of Akasha—the universal memory that records every thought, word, and deed. Akasha, she writes, is positioned a few feet from a person—or, when two or more are gathered, in the center of the room. It \"photographs and records each vibration, movement, and articulation of an individual.\""),
        stripHtml("Monument Eternal closes on grace as lived relation. \"Because of this closeness,\" she writes of the Supreme, \"I do not know what loneliness is, nor do I know what it feels like to be lonely, for I am never alone.\" Grace is the condition Coltrane is with, not an event that happens to her.")
      ]
    },
    {
      id: "chapter-two-part-i",
      title: "Chapter Two: Case Study 001 — \"Turiya & Ramakrishna\"",
      paragraphs: [
        stripHtml("…does not begin. It is thrown into being—keys arriving as portamento, sliding into pitch rather than striking it, a piano chord suspended in the middle distance with the declarative weight of an orator mid-sentence, already in motion, as though the listener has been admitted mid-transmission into a frequency that was never not sounding. Recorded in January 1970 in the basement studio of the Coltrane home in Dix Hills, Long Island, the track marks Alice Coltrane's definitive emergence as a sovereign composer and practicing Swamini—a teacher whose instrument operates as ontic rapport."),
        stripHtml("Ramakrishna: the 19th-century Bengali mystic whose entire practice was the embodied demonstration that every tradition—Vaishnavism, Tantra, Islam, Christianity—opens, when fully inhabited, into the same clearing. The title is a thesis: two cosmic traditions, one transmission. In the notes to Ptah the El Daoud, Alice wrote that her focus was, \"…to express and bring out the feeling of purification.\""),
        stripHtml("Ramakrishna Paramahamsa was an experimenter—a practitioner who moved sequentially and with total commitment through the initiatory technologies of multiple traditions. His perennialism bore no resemblance to the comparative textual extraction that dominant readings of the perennialist canon have mistaken for the thing itself. It was enacted, somatic, and verified in the body of a specific human being.")
      ]
    },
    {
      id: "chapter-three-part-i",
      title: "Chapter Three: Case Study 002 — \"Journey [to] Satchidananda\"",
      paragraphs: [
        stripHtml("Sat-Chit-Ananda: being, consciousness, bliss. The title of the devotional is itself an ontological circuit—the three aspects of Brahman held in simultaneous relation, each implying the others, none reducible to a sequence. The journey the title names is not spatial. It is the movement through which the practitioner's awareness—fractured by the monoculture's insistence on discrete, measurable selfhood—re-enters the vibratory field from which it was never actually separated."),
        stripHtml("The ashram recording demands a theory of the individual adequate to what it documents. Gilbert Simondon (2020) provides it. For Simondon, the individual is never a finished state. It is a phase in an ongoing process of individuation. When Alice Coltrane's disciples enter the bhajan, what occurs is not the expression of pre-existing selves through music. It is collective individuation: the simultaneous formation of individual and group through a shared encounter with a pre-individual field that neither the guru nor the disciple contains alone."),
        stripHtml("The journey to Sat-Chit-Ananda is the journey out of the master's clock and into the vibratory simultaneity that was never not vibrating. Githere (2022) names the condition that emerges when the clock stops and the unstruck sound becomes audible: Afropresentism—\"the space between the dream and the memory collapses into being your reality—now.\"")
      ]
    },
    {
      id: "creolization",
      title: "Creolization: Structures of Relation",
      paragraphs: [
        stripHtml("Édouard Glissant (1997) offers the most precise name for the operation through which Coltrane's philosophical vocabulary was composed. Poetics of Relation articulates creolization not as the hybridization of prior purities but as the generative encounter of irreducibly specific particulars producing something genuinely new while each source retains its distinctiveness. Relation identity is not the absence of ground; it is ground reconstituted as the capacity for what Glissant calls donner-avec—giving-with—and for opacity, the right of the other not to be reduced to the transparency a sovereign understanding would demand of them.")
      ]
    },
    {
      id: "on-archivization",
      title: "On Archivization",
      paragraphs: [
        stripHtml("Bernard Stiegler (1998) opens the methodological frame within which Coltrane's account of vibrational memory becomes legible at the register Western philosophy has found hardest to articulate. Technics and Time, 1 argues that consciousness is not interior to a self which subsequently engages with external technologies; consciousness and technics are co-originary. What Husserl named primary retention—the just-past held in the now of perception—and secondary retention—the remembered past recalled into the present—are supplemented and made possible by a third register Stiegler terms tertiary retention: the externalized mnemic support, the trace inscribed in matter—the record, the text, the photograph, the recording."),
        stripHtml("For this thesis, Stiegler's apparatus enables a reading this work has not yet staged. Coltrane's Akasha names the register itself—the field in which every vibration, thought, and movement persists as a condition of its having occurred at all. What Stiegler calls tertiary retention is the actualization of that persistence into perceivable inscription: the record, the cassette, the text, the recording.")
      ]
    },
    {
      id: "subject-object-figure-ground",
      title: "Subject: Object; Figure: Ground",
      paragraphs: [
        stripHtml("Black musical practice has long been received as a case that confirms theoretical claims made elsewhere. Fred Moten's In the Break (2003) radiates from what he calls \"the critical remixing of nonconvergent tracks\"—a procedure that refuses the direction Western theory has conventionally taken when approaching Black musical practice: for Moten, the Black radical tradition is not a case that confirms theoretical claims made elsewhere; it is the site from which the theoretical claims of Western modernity are themselves heard, belatedly, as echoes."),
        stripHtml("Moten's second chapter names the location of the operation: the break—in his words, \"a site at once internal and interstitial\" to the structures Black musical practice is often read as opposing from outside. \"Syncopation, performance, and the anarchic organization of phonic substance delineate an ontological field wherein black radicalism is set to work.\" The break's mode is \"a cutting and abundant refusal of closure.\"")
      ]
    }
  ],

  references: [
    "Adams, R. (2016). Alice Coltrane: The ecstatic music of Turiyasangitananda. Self-published.",
    "Agamben, G. (2009). The signature of all things: On method (L. D'Isanto & K. Attell, Trans.). Zone Books.",
    "Baraka, A. (1967). The changing same (R&B and new Black music). In Black music (pp. 180–211). William Morrow.",
    "Berkman, F. (2010). Monument eternal: The music of Alice Coltrane. Wesleyan University Press.",
    "Beta, A. (2026). Cosmic music: The life, art, and transcendence of Alice Coltrane. Da Capo Press / White Rabbit.",
    "Bohm, D. (1980). Wholeness and the implicate order. Routledge & Kegan Paul.",
    "brown, A. M. (2021). Black utopias: Speculative life and the music of other worlds. Duke University Press.",
    "Christovale, E. (2025). Alice Coltrane, Monument Eternal. Hammer Museum, University of California, Los Angeles. Delmonico Books–D.A.P.",
    "Coltrane-Turiyasangitananda, A. (1977). Monument eternal. Vedantic Center.",
    "Deleuze, G., & Guattari, F. (1987). A thousand plateaus: Capitalism and schizophrenia (B. Massumi, Trans.). University of Minnesota Press.",
    "Derrida, J. (1997). Of grammatology (G. C. Spivak, Trans.; corrected ed.). Johns Hopkins University Press. (Original work published 1967)",
    "Derrida, J., & Coleman, O. (2004). The other's language: Jacques Derrida interviews Ornette Coleman. Genre, 37(2), 319–329.",
    "Doraiswamy, G. (2024). [ ]: Archaeologies of the ether, affective matrices, and spi/ritual technologies of care [Doctoral dissertation, Harvard University].",
    "Du Bois, W. E. B. (1903). The souls of Black folk. A.C. McClurg.",
    "Ellis, C. (2004). The ethnographic I: A methodological novel about autoethnography. AltaMira Press.",
    "Erlmann, V. (2010). Reason and resonance: A history of modern aurality. Zone Books.",
    "Gallope, M. (2024). The musician as philosopher: New York's vernacular avant-garde, 1958–1978. University of Chicago Press.",
    "Githere, N. (2022). Afropresentism. Ding Ding Ding, 5.",
    "Glissant, É. (1997). Poetics of relation (B. Wing, Trans.). University of Michigan Press.",
    "Gupta, M. (1974). The gospel of Sri Ramakrishna (S. Nikhilananda, Trans.; 6th ed.). Sri Ramakrishna Math.",
    "Haraway, D. (1988). Situated knowledges: The science question in feminism and the privilege of partial perspective. Feminist Studies, 14(3), 575–599.",
    "Hofstadter, D. (2007). I am a strange loop. Basic Books.",
    "hooks, b. (1994). Teaching to transgress: Education as the practice of freedom. Routledge.",
    "Hui, Y. (2021). Art and cosmotechnics. University of Minnesota Press.",
    "Isherwood, C. (1965). Ramakrishna and his disciples. Simon & Schuster.",
    "Kernodle, T. (2010). Freedom is a constant struggle: Alice Coltrane and the redefining of the jazz avant-garde. Oxford University Press.",
    "Khan, H. I. (1996). The mysticism of sound and music (Rev. ed.). Shambhala. (Original work published 1923)",
    "Kierkegaard, S. (1983). Fear and trembling; Repetition. Princeton University Press. (Original work published 1843)",
    "Kristjánsson, K., & Fowers, B. J. (2024). Phronesis: Retrieving practical wisdom in psychology, philosophy, and education. Oxford University Press.",
    "Laruelle, F. (2013). Dictionary of non-philosophy (T. Adkins, Trans.). Univocal. (Original work published 1998)",
    "Lindberg, S. (2024). Bernard Stiegler's love of music. In Bernard Stiegler: Memories for the future (pp. 181–191). Bloomsbury.",
    "Lorde, A. (1984). Poetry is not a luxury. In Sister outsider: Essays and speeches (pp. 36–39). Crossing Press.",
    "Lugones, M. (2003). Pilgrimages/Peregrinajes: Theorizing coalition against multiple oppressions. Rowman & Littlefield.",
    "McLuhan, M. (1964). Understanding media: The extensions of man. McGraw-Hill.",
    "Medina, J. (2013). The epistemology of resistance: Gender and racial oppression, epistemic injustice, and resistant imaginations. Oxford University Press.",
    "Monson, I. (1996). Saying something: Jazz improvisation and interaction. University of Chicago Press.",
    "Moten, F. (2003). In the break: The aesthetics of the Black radical tradition. University of Minnesota Press.",
    "Moten, F., & Harney, S. (2013). The undercommons: Fugitive planning & Black study. Minor Compositions.",
    "Okiji, F. (2018). Jazz as critique: Adorno and Black expression revisited. Stanford University Press.",
    "Oliveros, P. (2005). Deep listening: A composer's sound practice. iUniverse.",
    "Phillips, R. (2025). Dismantling the master's clock: On race, space, and time. AK Press.",
    "Richardson, L. (2005). Writing: A method of inquiry. In The Sage handbook of qualitative research (3rd ed., pp. 923–948). Sage.",
    "Shiva, V. (1993). Monocultures of the mind: Perspectives on biodiversity and biotechnology. Third World Network.",
    "Simondon, G. (2020). Individuation in light of notions of form and information (T. Adkins, Trans.). University of Minnesota Press. (Original work published 1958)",
    "Stiegler, B. (1998). Technics and time, Vol. 1: The fault of Epimetheus (R. Beardsworth & G. Collins, Trans.). Stanford University Press.",
    "van Manen, M. (2016). Researching lived experience: Human science for an action sensitive pedagogy (2nd ed.). Routledge. (Original work published 1990)",
    "Weheliye, A. G. (2014). Habeas viscus: Racializing assemblages, biopolitics, and Black feminist theories of the human. Duke University Press.",
    "Weil, S. (1952). Gravity and grace (A. Wills, Trans.). Putnam.",
    "Williams, R. (1977). Marxism and literature. Oxford University Press.",
    "Wynter, S. (2003). Unsettling the coloniality of being/power/truth/freedom. CR: The New Centennial Review, 3(3), 257–337.",
    "Zapffe, P. W. (1993). The last messiah. In Wisdom in the open air: The Norwegian roots of deep ecology (pp. 40–52). University of Minnesota Press. (Original work published 1933)"
  ]
}

export function formatForPrompt(kb) {
  const sections = []

  sections.push("=== EPHEMERA ===")
  kb.ephemera.forEach(e => {
    sections.push(`[${e.id}] ${e.title}\n${e.meta}\n${e.body}\nSource: ${e.src}`)
  })

  sections.push("\n=== DISCOGRAPHY ===")
  kb.discography.forEach(d => {
    sections.push(`[${d.id}] ${d.title}\n${d.meta}\n${d.body}\nSource: ${d.src}`)
  })

  sections.push("\n=== READINGS ===")
  kb.passages.forEach(p => {
    const text = Array.isArray(p.paragraphs) ? p.paragraphs.join('\n') : ''
    sections.push(`[${p.id}] ${p.title}\n${text}`)
    if (p.footnotes) {
      Object.entries(p.footnotes).forEach(([k, v]) => {
        sections.push(`  Footnote ${k}: ${v}`)
      })
    }
  })

  sections.push("\n=== REFERENCES ===")
  kb.references.forEach(r => sections.push(typeof r === 'string' ? r : JSON.stringify(r)))

  return sections.join('\n\n')
}
