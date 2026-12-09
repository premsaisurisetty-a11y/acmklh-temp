/* ACM KLH Bachupally: site data.
   Edit this file to add or change events and team members; every page reads from it.
   Event dates use YYYY-MM-DD (add a time as YYYY-MM-DDTHH:MM for upcoming events so the countdown is exact).
   pending: true  marks an event whose full write-up has not been written yet. */

const EVENTS = [
  /* ---------------- 2023 ---------------- */
  { id: 'acm-outreach-griet-2023', title: 'ACM Outreach Session at GRIET', start: '2023-12-03', type: 'Outreach',
    venue: 'GRIET Campus, Hyderabad', attendance: '100+',
    body: ['The ACM KLH Student Chapter conducted an outreach and technical awareness session at Gokaraju Rangaraju Institute of Engineering & Technology (GRIET).',
           'The session focused on emerging technologies, leadership and the benefits of ACM membership, fostering inter-institutional collaboration and motivating students to get involved in computing communities.'],
    details: { 'Host institution': 'Gokaraju Rangaraju Institute of Engineering & Technology' } },
  { id: 'grand-inauguration-2023', title: 'Grand Inauguration of the KLH Bachupally ACM Student Chapter', short: 'Grand Inauguration of the Chapter',
    start: '2023-12-13', type: 'Flagship', venue: 'KLH Bachupally Campus', attendance: '500+', photo: 'img/inauguration-2023.jpg', featured: true,
    body: ['The KLH Bachupally ACM Student Chapter was officially inaugurated on 13 December 2023, marking a significant milestone in fostering innovation, research and technical excellence. The event was graced by faculty members, students and Chief Guest Prof. Ponnurangam Kumaraguru, who emphasised the responsible and safe use of technology.',
           'The inauguration featured lamp lighting, keynote sessions and interactive discussions that inspired students to engage actively in ACM activities, and set a strong foundation for the workshops, hackathons and knowledge-sharing initiatives that followed.'],
    details: { 'Chief guest': 'Prof. Ponnurangam Kumaraguru', 'Founding members': '20' } },
  { id: 'free-eye-camp-2023', title: 'Free Eye Camp', start: '2023-12-20', type: 'Social', venue: 'KLH Bachupally Campus', attendance: '300+',
    body: ['ACM KLH Bachupally organised a Free Eye Camp in collaboration with Vasan Eye Care to promote eye-health awareness among students and faculty.',
           'The camp provided free eye check-ups, vision tests and professional consultations, reinforcing the chapter’s commitment to student welfare and community service.'],
    details: { 'In collaboration with': 'Vasan Eye Care' } },

  /* ---------------- 2024 ---------------- */
  { id: 'mehndi-rangoli-competition-2024', title: 'Mehndi and Rangoli Competition, Sankranti', start: '2024-01-06', type: 'Cultural', venue: 'KLH Bachupally Campus', attendance: '100+',
    body: ['ACM KLH Bachupally organised a colourful Mehndi and Rangoli competition as part of the Sankranti celebrations. Students took part enthusiastically, showcasing intricate mehndi designs and vibrant rangoli patterns.',
           'The event promoted cultural engagement and community bonding, gave students a platform to express their artistic talents, and brought festive spirit to the campus.'],
    details: { Occasion: 'Sankranti' } },
  { id: 'kubernetes-session-2024', title: 'Interactive Kubernetes Session', start: '2024-01-25', type: 'Workshop', venue: 'KLH Bachupally Campus', attendance: '80+',
    body: ['ACM KLH Bachupally organised an interactive, hands-on Kubernetes session in collaboration with Red Hat Academy, introducing students to container orchestration and cloud-native application deployment.',
           'Led by industry expert Mr. Sai Kumar Vicharapu, the session gave practical exposure to Kubernetes architecture, deployments and troubleshooting, equipping students with in-demand industry skills.'],
    details: { Speaker: 'Mr. Sai Kumar Vicharapu', 'In collaboration with': 'Red Hat Academy', Format: 'Hands-on session' } },
  { id: 'innovatexpo-2024', title: 'ACMxKLH InnovateXpo 2024', start: '2024-02-19', type: 'Flagship', venue: 'KLH Bachupally Campus', attendance: '500+', photo: 'img/innovatexpo-2024.jpg', featured: true,
    body: ['ACMxKLH InnovateXpo 2024 was a flagship innovation fest held at the KLH Bachupally Campus, bringing together student innovators across domains such as AI, IoT, robotics and cyber security.',
           'The event featured keynote talks, project exhibitions and expert interactions that inspired students to think creatively and apply technology to real-world problems. More than 100 teams took part, making it the chapter’s largest event of the year.'],
    details: { 'Organised with': 'Department of Computer Science and Engineering', Teams: '100+', Domains: 'IoT, AI, Cyber Security, Robotics' } },
  { id: 'effective-communication-career-2024', title: 'Effective Communication for a Better Career', start: '2024-03-01', type: 'Workshop', venue: 'KLH Bachupally Campus', attendance: '100+',
    body: ['The ACM KLH Student Chapter hosted an Industry Faculty Orientation Lecture on building effective communication skills for career growth, conducted by career coach Mr. Abhinav Bhattacharya.',
           'The interactive lecture covered verbal and non-verbal communication, confidence building and professional etiquette, helping students and faculty bridge the gap between academic learning and workplace expectations.'],
    details: { Speaker: 'Mr. Abhinav Bhattacharya, career coach' } },
  { id: 'international-womens-day-2024', title: "International Women's Day", start: '2024-03-18', type: 'Cultural', venue: 'KLH Bachupally Campus', attendance: '200+', photo: 'img/womens-day-2024.jpg',
    body: ["The ACM Student Chapter at KLH Bachupally celebrated International Women's Day to honour the strength, resilience and achievements of women. Students, faculty and staff came together for inspiring speeches, cultural performances and artistic expressions.",
           'The celebration emphasised gender equality and empowerment, encouraging participants to reflect on the progress made and the journey ahead, and fostered a more inclusive and supportive academic environment.'],
    details: {} },
  { id: 'fintech-technical-requirements-2024', title: 'FinTech Technical Requirements: Guest Lecture', start: '2024-03-28', type: 'Talk', venue: 'KLH Bachupally Campus', attendance: '120+', photo: 'img/fintech-lecture-2024.jpg',
    body: ['The Department of CSE, in collaboration with ACM, conducted a session on the technical requirements of FinTech companies, introducing students to early-stage FinTech challenges and the skills they demand.',
           'Topics such as secure payment systems, APIs, blockchain and regulatory compliance were discussed, helping students gain industry-oriented knowledge and clarity about careers in the sector.'],
    details: { Speaker: 'Sri Venkata Satya Krishna', 'Organised with': 'Department of Computer Science and Engineering' } },
  { id: 'linux-installation-2024', title: 'Parallel Linux Installation: A Guide for Windows and Mac Users', short: 'Parallel Linux Installation', start: '2024-03-21', type: 'Workshop', venue: 'KLH Bachupally Campus', attendance: '', photo: 'img/linux-installation-2024.jpg', pending: true,
    body: ['A hands-on session that walked students through installing Linux alongside their existing Windows or macOS setup, so they could work in a Linux environment without giving up their current system.',
           'A full write-up of this event will be added soon.'], details: { Format: 'Hands-on session' } },
  { id: 'hackathon-ecosystem-2024', title: 'Empowering the Hackathon Ecosystem', start: '2024-04-10', type: 'Talk', venue: 'KLH Bachupally Campus', attendance: '', photo: 'img/hackathon-ecosystem-2024.jpg', pending: true,
    body: ['A chapter session focused on growing the hackathon culture on campus and helping students take part in, and build for, hackathons.',
           'A full write-up of this event will be added soon.'], details: {} },
  { id: 'agm-2024', title: '1st Annual General Meeting', start: '2024-04-23', type: 'Meeting', venue: 'KLH Bachupally Campus', attendance: 'Members only',
    body: ['The ACM Student Chapter at KLH Bachupally held its first Annual General Meeting to review the chapter’s progress and achievements.',
           'The meeting included presentations on past events and future goals, and recognised active members, strengthening collaboration and leadership within the chapter.'],
    details: {} },
  { id: 'international-yoga-day-2024', title: '10th International Yoga Day', start: '2024-06-21', type: 'Wellness', venue: 'KLH Bachupally Campus', attendance: '150+',
    body: ['KLH Bachupally Campus celebrated the 10th International Yoga Day with yoga sessions, mindfulness practices and awareness programmes focused on holistic well-being.',
           'The event encouraged students and staff to make yoga part of daily life, emphasising physical fitness, mental peace and overall wellness.'],
    details: {} },
  { id: 'tree-plantation-drive-2024', title: 'Tree Plantation Drive', start: '2024-08-20', type: 'Social', venue: 'KLH Bachupally Campus', attendance: '100+',
    body: ['KLH Bachupally Campus organised a five-day Tree Plantation Drive to promote environmental awareness and sustainability, with students and faculty planting saplings across the university grounds.',
           'The initiative resulted in more than 200 saplings being planted, reinforcing the importance of ecological responsibility and contributing to a greener campus.'],
    details: { Duration: 'Five days', Saplings: '200+' } },
  { id: 'national-space-day-2024', title: 'National Space Day 2024 Celebrations', start: '2024-08-23', type: 'Competition', venue: 'KLH Bachupally Campus', attendance: '200+', photo: 'img/space-day-2024.jpg',
    body: ['KLH Bachupally Campus celebrated National Space Day 2024 with a series of academic and creative competitions, including a quiz, a model-making contest and essay writing, to spread awareness of space science, exploration and India’s achievements in the space sector.',
           'Students demonstrated innovation, scientific thinking and enthusiasm for space research, and the celebrations inspired many to explore careers and research opportunities in space science and technology.'],
    details: { Competitions: 'Quiz, model making, essay writing', 'Model making and essay writing': '16 August 2024', Quiz: '23 August 2024' } },
  { id: 'azure-developer-day-2024', title: 'Azure Developer Day at Microsoft Hyderabad', start: '2024-09-07', type: 'Workshop', venue: 'Microsoft Hyderabad Office', attendance: '50+',
    body: ['ACM KLH organised Azure Developer Day at the Microsoft Hyderabad office, giving students hands-on exposure to cloud and AI technologies.',
           'Sessions on Azure AI Studio and cloud integration, led by Microsoft experts, strengthened participants’ technical skills and industry awareness.'],
    details: { 'In collaboration with': 'Microsoft', Topics: 'Azure AI Studio, cloud integration' } },
  { id: 'blood-donation-camp-2024', title: 'Blood Donation and Social Welfare Camp', start: '2024-09-18', type: 'Social', venue: 'KLH Bachupally Campus', attendance: '150+',
    body: ['The ACM Student Chapter organised a Blood Donation and Social Welfare Camp emphasising community service and social responsibility.',
           'With active participation from students and faculty, the camp contributed to local healthcare needs and inspired students to take part in social initiatives.'],
    details: {} },
  { id: 'responsible-safe-ai-2024', title: 'Responsible and Safe AI: Expert Talk', start: '2024-09-20', type: 'Talk', venue: 'KLH Bachupally Campus', attendance: '150+', photo: 'img/responsible-ai-talk.jpg',
    body: ['As part of the ACM Eminent Speaker Program, Prof. Ponnurangam Kumaraguru delivered a session on Responsible and Safe AI, focusing on ethical AI, safety considerations and the real-world implications of artificial intelligence.',
           'The interactive talk encouraged student participation through discussions and activities, made complex AI concepts accessible, and inspired students to adopt ethical practices in technology development.'],
    details: { Speaker: 'Prof. Ponnurangam Kumaraguru', Programme: 'ACM Eminent Speaker Program' } },
  { id: 'resume-building-workshop-2024', title: 'Resume Building Workshop', start: '2024-09-23', type: 'Workshop', venue: 'KLH Bachupally Campus', attendance: '100+',
    body: ['The KLH ACM Industry Connect Series organised a two-day workshop on resume building conducted by Ms. Divya Bhaktavatsalan, aimed at aligning students’ resumes with industry expectations.',
           'Through hands-on activities, resume reviews and personalised feedback, students learned to write ATS-friendly resumes, optimise their LinkedIn profiles and build a professional brand.'],
    details: { Speaker: 'Ms. Divya Bhaktavatsalan', Series: 'KLH ACM Industry Connect Series', Duration: 'Two days' } },
  { id: 'acm-india-regional-chapter-summit-2024', title: 'ACM India Regional Chapter Summit', start: '2024-10-18', type: 'Summit', venue: 'KLH Bachupally Campus', attendance: '300+', featured: true,
    body: ['KLH Bachupally hosted the ACM India Regional Chapter Summit, bringing together academicians, professionals and students from across the country.',
           'The summit featured keynote sessions, panel discussions and networking opportunities, fostering collaboration and innovation in computing.'],
    details: { Format: 'Keynotes, panels, networking' } },
  { id: 'spooky-strokes-halloween-2024', title: 'Spooky Strokes: Halloween Face Painting', start: '2024-10-19', type: 'Cultural', venue: 'KLH Bachupally Campus', attendance: '200+',
    body: ['The ACM KLH Student Chapter brought creativity and festive spirit to campus with Spooky Strokes, a Halloween face-painting event in which students transformed into spooky characters.',
           'The event encouraged creativity, fun and student engagement beyond academics, making it a memorable Halloween celebration on campus.'],
    details: {} },
  { id: 'tech-education-for-schools-2024', title: 'Tech Education for Schools Initiative', start: '2024-10-29', type: 'Outreach', venue: 'Various schools', attendance: '50+',
    body: ['ACM KLH launched the Tech Education for Schools initiative to promote digital literacy among underprivileged school students.',
           'Through coding workshops and interactive sessions, the initiative aimed to bridge the digital divide and inspire young minds to explore technology.'],
    details: { Format: 'Coding workshops in schools' } },
  { id: 'tech-for-good-challenge-2024', title: 'Tech for Good Challenge', start: '2024-11-20', type: 'Hackathon', venue: 'KLH Bachupally Campus', attendance: '100+',
    body: ['ACM KLH Bachupally hosted the Tech for Good Challenge, encouraging students to develop technology-driven solutions to real-world societal problems.',
           'The competition showcased innovative projects in healthcare, education and sustainability, highlighting social responsibility through technology.'],
    details: { Themes: 'Healthcare, education, sustainability' } },
  { id: 'hour-of-code-2024', title: 'Hour of Code 2024', start: '2024-12-10', type: 'Outreach', venue: 'Canary School, Hyderabad', attendance: '200+',
    body: ['The chapter took Hour of Code 2024 to Canary School in Hyderabad, introducing more than 200 young students to programming.',
           'The session used hands-on activities to show children how code works and encouraged them to keep exploring the world of programming and technology.'],
    details: { Programme: 'Hour of Code' } },

  /* ---------------- 2025 ---------------- */
  { id: 'sustainable-ai-challenges-2025', title: 'Sustainable AI Challenges', start: '2025-01-02', type: 'Hackathon', venue: 'KLH Bachupally Campus', attendance: '100+', photo: 'img/sustainable-ai-challenges-2025.jpg', pending: true,
    body: ['Sustainable AI Challenges was a hackathon hosted by ACM KLH at the KLH Bachupally Campus on 2 January 2025, attended by more than 100 students.',
           'A full write-up of this event will be added soon.'], details: {} },
  { id: 'genai-applications-2025', title: 'GenAI Applications: Trends and Best Practices', start: '2025-02-08', type: 'Workshop', venue: 'Virtual', attendance: '100+', pending: true,
    body: ['GenAI Applications: Trends and Best Practices was a virtual workshop hosted by ACM KLH on 8 February 2025, attended by more than 100 participants.',
           'A full write-up of this event will be added soon.'], details: { Format: 'Online' } },
  { id: 'sawit-ai-hackathon-2025', title: 'SAWiT.AI Hackathon', start: '2025-02-08', end: '2025-02-18', type: 'Hackathon', venue: 'KLH Bachupally Campus', attendance: '100+', photo: 'img/sawit-ai-2025.jpg', featured: true, pending: true,
    body: ['ACM KLH hosted the SAWiT.AI Hackathon at the KLH Bachupally Campus from 8 to 18 February 2025, with a full auditorium of student builders taking part.',
           'A full write-up of this event will be added soon.'], details: {} },
  { id: 'outstanding-community-service-award-2025', title: 'ACM India Outstanding Community Service Award', start: '2025-03-01', type: 'Award', venue: 'PSG College of Technology, Coimbatore', attendance: 'National event', photo: 'img/award-coimbatore.jpg', featured: true,
    body: ['KLH Bachupally ACM Student Chapter received the ACM India Student Chapter Award 2024 for Outstanding Community Service at the ACM India Annual Event 2025, held at PSG College of Technology, Coimbatore. The recognition places the chapter among the top ACM student chapters in India.',
           'The award, which carries a ₹40,000 honorarium, was received by Faculty In-Charge Prof. Muniraju Naidu V and Student Chapter President Bobba Thambi Aashish. It recognised the chapter’s health camps, blood donation drives, tree plantation, Hour of Code and school outreach programmes.'],
    details: { Award: 'ACM India Student Chapter Award 2024', Honorarium: '₹40,000', 'Received by': 'Prof. Muniraju Naidu V and Bobba Thambi Aashish' } },
  { id: 'acm-award-success-meet-2025', title: 'ACM Award Success Meet', start: '2025-03-07', type: 'Meeting', venue: 'KLH Bachupally Campus', attendance: '100+', pending: true,
    body: ['The chapter held an Award Success Meet at the KLH Bachupally Campus on 7 March 2025, following its ACM India Outstanding Community Service Award.',
           'A full write-up of this event will be added soon.'], details: {} },
  { id: 'axiomive-ideathon-2025', title: 'AxiomIVE Ideathon', start: '2025-03-11', end: '2025-03-17', type: 'Competition', venue: 'KLH Bachupally Campus', attendance: '100+', pending: true,
    body: ['AxiomIVE was an ideathon competition run by ACM KLH from 11 to 17 March 2025, with more than 100 participants.',
           'A full write-up of this event will be added soon.'], details: {} },
  { id: 'acm-w-formation-2025', title: 'ACM-W Chapter Formation', start: '2025-03-28', type: 'Meeting', venue: 'KLH Bachupally Campus', attendance: '100+', photo: 'img/acm-w-formation-2025-crop.jpg', pending: true,
    body: ['On 28 March 2025 the chapter formed ACM-W, its women-in-computing chapter, to promote diversity and inclusion in technology at KLH Bachupally.',
           'A full write-up of this event will be added soon.'], details: {} },
  { id: 'marketing-awareness-career-2025', title: 'Marketing Awareness and Career Opportunities', start: '2025-03-29', type: 'Workshop', venue: 'KLH Bachupally Campus', attendance: '100+', photo: 'img/marketing-awareness-2025.jpg', pending: true,
    body: ['A workshop on marketing awareness and career opportunities, held at the KLH Bachupally Campus on 29 March 2025.',
           'A full write-up of this event will be added soon.'], details: {} },
  { id: 'world-creativity-innovation-day-2025', title: 'World Creativity and Innovation Day', start: '2025-04-15', type: 'Cultural', venue: 'KLH Bachupally Campus', attendance: '100+', pending: true,
    body: ['The chapter celebrated World Creativity and Innovation Day at the KLH Bachupally Campus on 15 April 2025.',
           'A full write-up of this event will be added soon.'], details: {} },
  { id: 'fueled-contest-2-2025', title: 'Fueled Contest 2.0', start: '2025-05-05', end: '2025-05-26', type: 'Competition', venue: 'KLH Bachupally Campus', attendance: '100+', pending: true,
    body: ['Fueled Contest 2.0 was a competition run by ACM KLH from 5 to 26 May 2025, with more than 100 participants.',
           'A full write-up of this event will be added soon.'], details: {} },
  { id: 'acm-e-gaming-2025', title: 'ACM E-Gaming', start: '2025-05-20', type: 'Competition', venue: 'KLH Bachupally Campus', attendance: '100+', pending: true,
    body: ['ACM E-Gaming was an e-sports competition held at the KLH Bachupally Campus on 20 May 2025.',
           'A full write-up of this event will be added soon.'], details: {} },
  { id: 'guest-lecture-era-of-ai-2025', title: 'Guest Lecture: In the Era of AI', start: '2025-07-26', type: 'Talk', venue: 'KLH Bachupally Campus', attendance: '100+', pending: true,
    body: ['A guest lecture on working and learning in the era of AI, held at the KLH Bachupally Campus on 26 July 2025.',
           'A full write-up of this event will be added soon.'], details: {} },
  { id: 'knowation-learning-hackathon-2025', title: 'Knowation Learning Hackathon', start: '2025-08-07', type: 'Hackathon', venue: 'KLH Bachupally Campus', attendance: '100+', photo: 'img/knowation-hackathon-2025.jpg', pending: true,
    body: ['The Knowation Learning Hackathon was held at the KLH Bachupally Campus on 7 August 2025, with more than 100 participants.',
           'A full write-up of this event will be added soon.'], details: {} },
  { id: 'acm-student-town-hall-2025', title: 'ACM Student Town Hall', start: '2025-08-22', type: 'Meeting', venue: 'Virtual', attendance: '100+', pending: true,
    body: ['The chapter took part in the ACM Student Town Hall, held online on 22 August 2025.',
           'A full write-up of this event will be added soon.'], details: { Format: 'Online' } },
  { id: 'acm-klh-mahotsav-2025', flagship: true, title: 'ACM KLH Mahotsav 2025', start: '2025-08-29', type: 'Flagship', venue: 'KLH Bachupally Campus', attendance: '100+', photo: 'img/mahotsav-2025.jpg', featured: true,
    body: ['ACM KLH Mahotsav 2025 was a full-day celebration at the KLH Bachupally Campus marking two years since the ACM Student Chapter was founded, a platform that has fostered innovation, leadership and professional growth among its members.',
           'The day showcased the chapter’s ACM initiatives, innovative student projects and the milestones of its journey so far, as a tribute to the dedication and creativity of the student community.'],
    details: { Occasion: 'Two years of the chapter' } },
  { id: 'gpt-cracker-novus-2025', title: 'GPT Cracker: Novus', start: '2025-10-18', type: 'Workshop', venue: 'KLH Bachupally Campus', attendance: '100+', pending: true,
    body: ['GPT Cracker: Novus was a workshop held at the KLH Bachupally Campus on 18 October 2025.',
           'A full write-up of this event will be added soon.'], details: {} },
  { id: 'mobility-sustainability-2025', title: 'Mobility Sustainability Discussions', start: '2025-11-12', type: 'Talk', venue: 'KLH Bachupally Campus', attendance: '100+', pending: true,
    body: ['A discussion session on sustainable mobility, held at the KLH Bachupally Campus on 12 November 2025.',
           'A full write-up of this event will be added soon.'], details: {} },
  { id: 'industrial-iot-computer-vision-2025', title: 'Industrial IoT and Computer Vision', start: '2025-12-18', type: 'Workshop', venue: 'KLH Bachupally Campus', attendance: '100+', photo: 'img/industrial-iot-cv-2025.jpg', pending: true,
    body: ['A workshop on Industrial IoT and computer vision, held at the KLH Bachupally Campus on 18 December 2025.',
           'A full write-up of this event will be added soon.'], details: {} },

  /* ---------------- 2026 ---------------- */
  { id: 'poster-launch-ceremony-2026', title: 'Poster Launch Ceremony', start: '2026-01-31', type: 'Meeting', venue: 'KLH Bachupally Campus', attendance: '100+', photo: 'img/poster-launch-2026.jpg', pending: true,
    body: ['The chapter held a poster launch ceremony at the KLH Bachupally Campus on 31 January 2026.',
           'A full write-up of this event will be added soon.'], details: {} },
  { id: 'iit-hyderabad-annual-summit-2026', title: 'IIT Hyderabad Annual Summit', start: '2026-02-14', type: 'Summit', venue: 'IIT Hyderabad', attendance: '100+', photo: 'img/iit-hyderabad-summit-2026.jpg', pending: true,
    body: ['Chapter members took part in the IIT Hyderabad Annual Summit on 14 February 2026.',
           'A full write-up of this event will be added soon.'], details: {} },
  { id: 'from-curiosity-to-exploits-2026', title: 'From Curiosity to Exploits', start: '2026-02-19', type: 'Talk', venue: 'KLH Bachupally Campus', attendance: '100+', pending: true,
    body: ['From Curiosity to Exploits was a guest lecture on security held on 19 February 2026.',
           'A full write-up of this event will be added soon.'], details: { Format: 'Guest lecture' } },
  { id: 'ai-student-summit-2026', flagship: true, title: 'ACM AI Student Summit 2026', start: '2026-02-27', end: '2026-02-28', type: 'Hackathon', venue: 'KLH Bachupally Campus', attendance: '3,500 students', photo: 'img/ai-student-summit-2026.jpg', featured: true,
    body: ['KLH Bachupally Campus hosted the AI Student Summit 2026 on 27 and 28 February, organised by the KLH ACM Student Chapter. Its flagship event was Hack with AI, a national-level 24-hour hackathon.',
           'The summit drew more than 750 teams and 3,500 students from institutions across India, one of the largest events the chapter has run, and highlighted the chapter’s role in promoting student innovation across Telangana.'],
    details: { 'Flagship event': 'Hack with AI, 24-hour hackathon', Teams: '750+' } },
  { id: 'higher-education-awareness-2026', title: 'Awareness Programme on Higher Education', start: '2026-04-30', type: 'Workshop', venue: 'KLH Bachupally Campus', attendance: '100+', pending: true,
    body: ['An awareness programme on higher-education opportunities, held at the KLH Bachupally Campus on 30 April 2026.',
           'A full write-up of this event will be added soon.'], details: {} },
  { id: 'role-of-indian-industry-2026', title: 'Role of Indian Industry: Global Opportunities and Technology Trends', start: '2026-08-05', type: 'Talk', venue: 'KLH Bachupally Campus', attendance: '150+', poster: 'img/poster-role-of-indian-industry.jpg',
    body: ['A guest lecture on the role of Indian industry in the context of global opportunities and technology trends, delivered by Rtn. P. Chandan Kumar, an entrepreneur, technology innovator, waste-management and smart-systems specialist, and Rotary leader.',
           'Organised by the Department of Computer Science and Engineering in association with the KLH ACM Student Chapter and ACM-W, the session gave students insight into how Indian industry is shaping and adapting to global technological change.'],
    details: { Speaker: 'Rtn. P. Chandan Kumar', 'Organised with': 'Department of CSE and ACM-W' } },
  { id: 'architecture-to-cloud-2026', title: 'Architecture to Cloud: Five-Day International Workshop', start: '2026-08-05', end: '2026-08-08', type: 'Workshop', venue: 'KLH Bachupally Campus', attendance: '150+', photo: 'img/architecture-to-cloud-2026.jpg', poster: 'img/poster-architecture-to-cloud.jpg',
    body: ['A five-day international workshop on Architecture to Cloud featuring Dr. IR. Malathy Batumalay, Professor at the Faculty of Data Science and IT, INTI International University, Malaysia.',
           'Organised by the Department of Computer Science and Engineering in association with the KLH ACM Student Chapter and ACM-W, the workshop covered the main aspects of cloud architecture and gave students and professionals the chance to learn from a global expert.'],
    details: { Speaker: 'Dr. IR. Malathy Batumalay, INTI International University, Malaysia', Duration: 'Five days', 'Organised with': 'Department of CSE and ACM-W' } },
  { id: 'microsoft-pre-hackathon-2026', title: 'Microsoft Pre-Hackathon', start: '2026-09-19', type: 'Hackathon', venue: 'KLH Bachupally Campus', attendance: '100+', photo: 'img/microsoft-pre-hackathon.jpg', pending: true,
    body: ['A pre-hackathon session held at the KLH Bachupally Campus on 19 September 2026, ahead of the hackathon with Microsoft Hyderabad.',
           'A full write-up of this event will be added soon.'], details: {} },
  { id: 'microsoft-hackathon-2026', title: 'Hackathon with Microsoft Hyderabad', start: '2026-09-27', type: 'Hackathon', venue: 'KLH Bachupally Campus', attendance: '100+', photo: 'img/microsoft-hackathon.jpg', pending: true,
    body: ['A hackathon run with Microsoft Hyderabad at the KLH Bachupally Campus on 27 September 2026.',
           'A full write-up of this event will be added soon.'], details: { 'In collaboration with': 'Microsoft Hyderabad' } },
  { id: 'acm-india-industry-day-2026', flagship: true, title: 'ACM India Industry Day 2026', start: '2026-10-31T09:00', type: 'Summit', venue: 'KLH University, Bowrampet Campus', attendance: 'Open to all', featured: true, photo: 'img/industry-day-2026.jpg',
    body: ['ACM India Industry Day 2026 was an annual symposium, jointly organised by ACM India and the KLH University Bachupally ACM Student Chapter, that brought together industry leaders, academic scholars, researchers and student innovators to bridge the gap between classroom theory and industrial practice.',
           'The day featured expert talks, panel discussions, a student spotlight, a project expo where student teams demonstrated software and machine-learning prototypes, Ask-Me-Anything sessions and industry networking. Entry was free for students, faculty, researchers and professionals.'],
    details: { 'Organised with': 'ACM India', Programme: 'Talks, panels, project expo, AMA sessions, networking', Entry: 'Free' } }
];

/* ---------------- Team ---------------- */
// linkedin: each member's profile URL. Leave it '' to show a blank side on that member's cube.
const CHAPTER_LINKEDIN = 'https://www.linkedin.com/company/klhbachupallyacm/';
const TEAMS = {
  present: {
    label: 'Present Team',
    // photo: path to a square head-and-shoulders picture in img/team/ (optional; initials are shown without one)
    members: [
      { name: 'Samrat Reddy', role: 'Chairperson', photo: 'img/team/samrat-reddy.jpg', linkedin: 'https://www.linkedin.com/in/samrat-reddy/' },
      { name: 'Shreyas Panjala', role: 'Vice Chair', photo: 'img/team/shreyas-panjala.jpg', linkedin: 'https://www.linkedin.com/in/shreyas-panjala/' },
      { name: 'Yashwanth Yalamanchili', role: 'Treasurer & Events Head', photo: 'img/team/yashwanth-yalamanchili.jpg', linkedin: 'https://www.linkedin.com/in/yashwanth-yalamanchili-b483783b5/' },
      { name: 'Prem Sai Surisetti', role: 'Webmaster', photo: 'img/team/prem-sai-surisetti.jpg', linkedin: 'https://www.linkedin.com/in/prem-sai-surisetti/' },
      { name: 'Mohammad Rehan', role: 'Technical Head', photo: 'img/team/mohammad-rehan.jpg', linkedin: 'https://www.linkedin.com/in/mohammad-rehan-6b0641287/' },
      { name: 'D Moksha Siva Sai', role: 'PR & Social Media Head', photo: 'img/team/d-moksha-siva-sai.jpg', linkedin: 'https://www.linkedin.com/in/d-moksha-siva-sai-9677b23a2/' },
      { name: 'V Uthejitha', role: 'Creative & Design Head', photo: 'img/team/v-uthejitha.jpg', linkedin: 'https://www.linkedin.com/in/uthejitha-reddy/' },
      { name: 'Bhavagna Sai Reddy', role: 'Membership Chair', photo: 'img/team/bhavagna-sai-reddy.jpg', linkedin: 'https://www.linkedin.com/in/bhavagna-sai-reddy/' },
      { name: 'Nihal Metuku', role: 'Secretary', photo: 'img/team/nihal-metuku.jpg', linkedin: 'https://www.linkedin.com/in/nihal-metuku-1021a9275/' },
      { name: 'Karthik Reddy', role: 'Operations and Logistics Head', photo: 'img/team/karthik-reddy.jpg', linkedin: 'https://www.linkedin.com/in/karthik-reddy-16a875427/' },
      { name: 'Sai Prasanna', role: 'Outreach and Sponsorship Head', photo: 'img/team/sai-prasanna.jpg', linkedin: '' }
    ]
  },
  previous: {
    label: 'Previous Team',
    members: [
      { name: 'Bobba Thambi Aashish', initials: 'BA', photo: 'img/team/founding/bobba-thambi-aashish.jpg', role: 'President', linkedin: '' },
      { name: 'Balaji Ummaneni', photo: 'img/team/founding/balaji-ummaneni.jpg', role: 'Vice President', linkedin: '' },
      { name: 'Virinchi Deevi', photo: 'img/team/founding/virinchi-deevi.jpg', role: 'Secretary', linkedin: '' },
      { name: 'U Senthil Kumar', initials: 'SK', photo: 'img/team/founding/u-senthil-kumar.jpg', role: 'Treasurer', linkedin: '' },
      { name: 'Babbula Nishanth', role: 'Member', photo: 'img/team/founding/babbula-nishanth.jpg', linkedin: '' },
      { name: 'Sameer Farhad', role: 'Member', photo: 'img/team/founding/sameer-farhad.jpg', linkedin: '' }
    ]
  },
  founding: {
    label: 'Founding Team',
    note: 'Office bearers as listed on the chapter\u2019s first website.',
    members: [
      { name: 'Bobba Thambi Aashish', initials: 'BA', photo: 'img/team/founding/bobba-thambi-aashish.jpg', role: 'ACM President', linkedin: '' },
      { name: 'Balaji Ummaneni', photo: 'img/team/founding/balaji-ummaneni.jpg', role: 'Vice-Chairperson', linkedin: '' },
      { name: 'Virinchi Deevi', photo: 'img/team/founding/virinchi-deevi.jpg', role: 'Treasurer', linkedin: '' },
      { name: 'U Senthil Kumar', initials: 'SK', photo: 'img/team/founding/u-senthil-kumar.jpg', role: 'Webmaster', linkedin: '' },
      { name: 'Joshitha Satya Koyyana', photo: 'img/team/founding/joshitha-satya-koyyana.jpg', role: 'Membership Head', linkedin: '' }
    ]
  }
};
/* Present Team display order, by role. Members are sorted automatically into this order,
   so new people can be added anywhere in the list above. */
const ROLE_ORDER = [
  /^chair/i,                      // Chair
  /^vice/i,                       // Vice Chair
  /treasurer/i,                   // Treasurer (placed before the Secretary at the chapter's request)
  /secretary/i,                   // Secretary
  /membership/i,                  // Membership Chair
  /webmaster/i,                   // Webmaster
  /event|programm/i,              // Events and Programming Head
  /operation|logistic/i,          // Operations and Logistics Head
  /outreach|sponsor/i,            // Outreach and Sponsorships Head
  /\bpr\b|social/i,              // PR and Social Media Head
  /technical/i,                   // Technical Head
  /design|creative/i              // Design and Creative Head
];
(function () {
  const rank = m => { const i = ROLE_ORDER.findIndex(re => re.test(m.role)); return i < 0 ? ROLE_ORDER.length : i; };
  const list = TEAMS.present.members;
  const pos = new Map(list.map((m, i) => [m, i]));
  list.sort((a, b) => rank(a) - rank(b) || pos.get(a) - pos.get(b));
})();

const FACULTY = [
  { name: 'Dr. L. Koteswara Rao', role: 'Advisor', photo: 'img/faculty/l-koteswara-rao.jpg' },
  { name: 'Dr. Muniraju Naidu V', role: 'Faculty Sponsor', photo: 'img/faculty/muniraju-naidu-v.jpg' },
  { name: 'Dr. SreeramaMurthy K', role: 'Faculty Sponsor', photo: 'img/faculty/sreeramamurthy-k.jpg' }
];

/* ---------------- helpers shared by the pages ---------------- */
const ACM = (() => {
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const parse = s => { const [d, t] = s.split('T'); const [y, m, dd] = d.split('-').map(Number); const [h, mi] = (t || '00:00').split(':').map(Number); return new Date(y, m - 1, dd, h, mi); };
  const endOf = e => { const d = parse(e.end || e.start); if (!(e.end || e.start).includes('T')) d.setHours(23, 59, 59); return d; };
  const fmt = d => `${String(d.getDate()).padStart(2, '0')} ${MON[d.getMonth()]} ${d.getFullYear()}`;
  function label(e) {
    const a = parse(e.start);
    if (!e.end) return fmt(a);
    const b = parse(e.end);
    if (a.getMonth() === b.getMonth() && a.getFullYear() === b.getFullYear()) return `${String(a.getDate()).padStart(2, '0')}–${fmt(b)}`;
    return `${fmt(a)} – ${fmt(b)}`;
  }
  // past: finished; present: happening now; future: not started yet
  function status(e, now = new Date()) {
    if (now < parse(e.start)) return 'future';
    if (now <= endOf(e)) return 'present';
    return 'past';
  }
  const year = e => parse(e.start).getFullYear();
  const sorted = (dir = -1) => [...EVENTS].sort((a, b) => dir * (parse(a.start) - parse(b.start)));
  const byId = id => EVENTS.find(e => e.id === id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  return { parse, endOf, label, status, year, sorted, byId, esc, fmt };
})();
