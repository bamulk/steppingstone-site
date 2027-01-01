// Plain text, or a run of text with links inside it.
export type RichText = string | (string | { text: string; href: string })[];

export type ListItem = { lead?: string; text: RichText; href?: string };

export type Block =
  | { type: "p"; text: RichText }
  | { type: "h2"; text: string }
  | { type: "ul"; items: ListItem[] }
  | { type: "img"; src: string; width: number; height: number; alt: string; caption?: string };

export type Article = {
  slug: string;
  title: string;
  date: string; // ISO date
  excerpt: string;
  image?: { src: string; width: number; height: number; alt: string; caption?: string };
  body: Block[];
};

// Newest first. The two oldest were carried over from the previous WordPress site.
export const articles: Article[] = [
  {
    slug: "finding-your-people",
    title: "Finding Your People: A First-Timer’s Guide to Recovery Meetings in Sacramento",
    date: "2027-01-01",
    excerpt:
      "Walking into a room full of strangers can feel like the hardest part of recovery. Here’s what to expect at a first meeting, and where to find one in the Sacramento area.",
    image: {
      src: "/images/news/finding-your-people.webp",
      width: 1200,
      height: 630,
      alt: "Illustration of a circle of stepping stones around a glowing lantern at sunset, with the title Finding Your People: A First-Timer’s Guide to Recovery Meetings in Sacramento.",
    },
    body: [
      {
        type: "p",
        text: "Walking into a room full of strangers can feel like the hardest part of recovery. You may wonder whether you’ll have to talk, whether someone will recognize you, or whether you’ll fit in at all.",
      },
      {
        type: "p",
        text: "If so, you’re in good company. Everyone in that room had a first meeting, too. Here’s what to expect at a first meeting, and where to find one in the Sacramento area.",
      },
      { type: "h2", text: "Why people matter in recovery" },
      {
        type: "p",
        text: "SAMHSA, the federal agency for substance use and mental health, names community as one of four areas that support a life in recovery. It describes community as “having relationships and social networks that provide support, friendship, love, and hope.”",
      },
      {
        type: "p",
        text: "Meetings are one place to start building that. They’re a regular part of the week at Stepping Stone Sober Living, too, where every woman attends recovery meetings and finds a sponsor.",
      },
      { type: "h2", text: "What to expect the first time" },
      {
        type: "ul",
        items: [
          {
            lead: "You can just listen.",
            text: "Alcoholics Anonymous (A.A.) tells newcomers they can sit, listen, and learn. Sharing is up to you.",
          },
          {
            lead: "It’s free to attend.",
            text: "A.A. and Narcotics Anonymous (NA) have no dues or fees. Members may give a little when a basket is passed.",
          },
          {
            lead: "Open or closed.",
            text: "Anyone can attend an open meeting, including family and friends. Closed meetings are for people who have, or think they may have, a problem with alcohol or drugs.",
          },
          {
            lead: "Early is easier.",
            text: "NA suggests arriving early, staying a while afterward, and asking questions.",
          },
        ],
      },
      {
        type: "p",
        text: "Every group has its own feel. If the first one isn’t right for you, try another.",
      },
      { type: "h2", text: "Where to find a meeting" },
      {
        type: "ul",
        items: [
          {
            lead: "Alcoholics Anonymous:",
            text: ["The Central California Fellowship serves the greater Sacramento area. Its 24-hour hotline is (916) 454-1100. The ", { text: "online meeting finder", href: "https://www.aasacramento.org/meetings" }, " lets you choose women’s, open, online, or in-person meetings."],
          },
          {
            lead: "Narcotics Anonymous:",
            text: "Call the 24-hour helpline at 1-800-600-HOPE (4673), or text your zip code to the same number for a link to a meeting list. NA welcomes people whatever drug they used.",
          },
          {
            lead: "SMART Recovery:",
            text: "These free meetings are led by trained volunteers, online and in person. They usually include a check-in, a group discussion, and practice with SMART’s tools.",
          },
          {
            lead: "Women for Sobriety:",
            text: "These free meetings are for women 18 and older, led by trained peer facilitators. Many are held online, so you can join from home.",
          },
        ],
      },
      {
        type: "p",
        text: "Meeting times change, so check the listing or call before you go.",
      },
      { type: "h2", text: "Finding a sponsor" },
      {
        type: "p",
        text: "A sponsor is someone further along in recovery who shares their experience with you, one on one. A.A. says sponsor and newcomer “meet as equals.”",
      },
      {
        type: "p",
        text: "You don’t need a perfect speech to ask. Listen for someone whose recovery you admire and who feels easy to talk to. Then try, “Would you be willing to sponsor me?” A.A.’s custom is for women to sponsor women, and you’re free to change sponsors if someone else is a better fit.",
      },
      {
        type: "p",
        text: "If asking feels like too much today, ask one woman for her phone number. That counts.",
      },
      { type: "h2", text: "For families: there’s a room for you, too" },
      {
        type: "p",
        text: ["Al-Anon is for anyone affected by someone else’s drinking, and Alateen is for teens. You can share or simply pass. Al-Anon suggests trying at least six meetings before you decide whether it helps. Meetings are held in person, online, and by phone, and you can search for one at ", { text: "al-anon.org", href: "https://al-anon.org/al-anon-meetings/" }, "."],
      },
      {
        type: "p",
        text: "You can support your loved one’s meetings in small ways as well. Offer a ride, watch the kids for an hour, or keep dinner warm. What’s said in the room is private, so let them choose what to tell you.",
      },
      { type: "h2", text: "If you need more than a meeting" },
      {
        type: "ul",
        items: [
          {
            lead: "Sacramento County BHS-SAC:",
            text: "the county’s screening and referral line for mental health and substance use services. Call (916) 875-1055 or toll-free (888) 881-4881, 24 hours a day, 365 days a year. California Relay: 711.",
          },
          {
            lead: "SAMHSA National Helpline:",
            text: "free, confidential referrals and information, 24/7, in English and Spanish. Call 1-800-662-HELP (4357). TTY: 1-800-487-4889.",
          },
          {
            lead: "988 Suicide & Crisis Lifeline:",
            text: "call or text 988 any time, for yourself or someone you’re worried about.",
          },
          {
            lead: "In an emergency:",
            text: "call 911.",
          },
        ],
      },
      { type: "h2", text: "One chair, one hour" },
      {
        type: "p",
        text: "You don’t have to decide today whether you’ll go forever. Pick one meeting this week, and put it on your calendar. Bring a housemate or a friend if that helps. Then take a chair and stay for the hour.",
      },
      {
        type: "p",
        text: "From all of us at Stepping Stone Sober Living, we hope you find your people.",
      },
      { type: "h2", text: "Sources" },
      {
        type: "ul",
        items: [
          { text: "SAMHSA: About recovery", href: "https://www.samhsa.gov/substance-use/recovery/about" },
          { text: "Alcoholics Anonymous: New to A.A.", href: "https://www.aa.org/new-to-aa" },
          { text: "Alcoholics Anonymous: Frequently asked questions about A.A.", href: "https://www.aa.org/sites/default/files/literature/assets/p-57_faqAboutAA_largeprint.pdf" },
          { text: "Alcoholics Anonymous: Questions and answers on sponsorship", href: "https://www.aa.org/sites/default/files/literature/assets/p-15_Q&AonSpon.pdf" },
          { text: "Central California Fellowship of A.A.: About", href: "https://aasacramento.org/about-ccfaa/" },
          { text: "Central California Fellowship of A.A.: Meeting finder", href: "https://www.aasacramento.org/meetings" },
          { text: "Narcotics Anonymous: An introduction to NA meetings", href: "https://na.org/e-lit/ip-29-introduction-to-na-meetings/" },
          { text: "Sacramento Fellowship of Narcotics Anonymous", href: "https://sites.google.com/sacfna.org/welcomehome/home" },
          { text: "SMART Recovery: Attending your first meeting", href: "https://support.smartrecovery.org/attending-your-first-smart-recovery-meeting" },
          { text: "Women for Sobriety: About meetings", href: "https://womenforsobriety.org/about-wfs-meetings/" },
          { text: "Al-Anon: Tips for newcomers", href: "https://al-anon.org/blog/tips-to-pass-on-to-clients-attending-al-anon-as-newcomers/" },
          { text: "Al-Anon: Meetings", href: "https://al-anon.org/al-anon-meetings/" },
          { text: "Sacramento County: BHS-SAC", href: "https://dhs.saccounty.gov/us/en/behavioral-health/behavioral-health-services/entry-point/bhs-sac.html" },
          { text: "SAMHSA: National Helpline", href: "https://www.samhsa.gov/find-help/helplines/national-helpline" },
          { text: "SAMHSA: 988 Lifeline FAQs", href: "https://www.samhsa.gov/mental-health/988/faqs" },
        ],
      },
    ],
  },
  {
    slug: "a-new-year-in-recovery",
    title: "A New Year in Recovery: Small Steps, Not Big Resolutions",
    date: "2026-12-01",
    excerpt:
      "January comes with a lot of pressure to reinvent everything at once. Here's a gentler idea: the new year doesn't have to be a dramatic fresh start.",
    image: {
      src: "/images/news/a-new-year-in-recovery.webp",
      width: 1200,
      height: 630,
      alt: "Illustration of a sunrise over rolling hills, with stepping stones leading from a small sprout, and the title A New Year in Recovery: Small Steps, Not Big Resolutions.",
    },
    body: [
      {
        type: "p",
        text: "January comes with a lot of pressure to reinvent everything at once. New gym, new diet, new you. For women in recovery, that pressure can feel heavy. A long list of resolutions can quietly turn into a list of reasons to feel like you've fallen short.",
      },
      {
        type: "p",
        text: "Here's a gentler idea: the new year doesn't have to be a dramatic fresh start. It can be a quiet look at what's already working, and one or two small steps forward.",
      },
      { type: "h2", text: "Recovery is growth, not perfection" },
      {
        type: "p",
        text: "SAMHSA, the federal agency that leads public health efforts on substance use and mental health, describes recovery as \"continual growth and improvement in one's health and wellness and managing setbacks.\" We love that wording. It doesn't say perfect. It says growing, and it names setbacks as part of the road.",
      },
      {
        type: "p",
        text: "SAMHSA also says that \"hope, the belief that these challenges and conditions can be overcome, is the foundation of recovery.\" If you're reading this, that hope is already part of your story.",
      },
      { type: "h2", text: "A simple way to look back and look ahead" },
      {
        type: "p",
        text: "SAMHSA names four areas that support a life in recovery. They make a useful checklist for the turn of the year. Read through them and notice which one feels steady and which one could use a little care.",
      },
      {
        type: "ul",
        items: [
          {
            lead: "Health:",
            text: "How are you caring for your body and your feelings? Are you getting rest, eating regular meals, and keeping the appointments that matter to you?",
          },
          {
            lead: "Home:",
            text: "Do you have a stable, safe place to live, with people around you who respect your recovery?",
          },
          {
            lead: "Purpose:",
            text: "What gives your days meaning? SAMHSA's examples include a job, school, volunteering, caring for family, and creative work.",
          },
          {
            lead: "Community:",
            text: "Who are the people who offer you support, friendship, love, and hope? Who could you lean on a little more?",
          },
        ],
      },
      { type: "p", text: "You don't need to fix all four. Pick one area and choose one small step." },
      { type: "h2", text: "Small steps that add up" },
      { type: "p", text: "A small step is one you can actually picture yourself doing this week. A few ideas:" },
      {
        type: "ul",
        items: [
          { text: "Write your meeting days into your January calendar now, before the month fills up." },
          { text: "Call or text one supportive person each week, even just to say hello." },
          { text: "Keep one simple routine, like making your bed, a short walk, or a few minutes of quiet in the morning." },
          { text: "Try one thing that builds purpose: a library card, a class, a volunteer shift, or a creative project." },
          { text: "Write down three reasons you chose recovery, and keep the list where you'll see it." },
        ],
      },
      { type: "p", text: "When a step becomes easy, add another. That's how a year gets built, one day at a time." },
      { type: "h2", text: "When a day goes sideways" },
      {
        type: "p",
        text: "Hard days will come. SAMHSA notes that setbacks are a normal part of life, which is why resilience is a key part of recovery. A rough day doesn't erase the progress you've made. Reach out to your sponsor, your house, or your meeting, and start again with the next small step.",
      },
      { type: "h2", text: "For families: what helps" },
      {
        type: "p",
        text: "SAMHSA points out that recovery is supported by peers, friends, and family. A few ways to help in the new year:",
      },
      {
        type: "ul",
        items: [
          { text: "Ask what support looks like to her, rather than guessing." },
          { text: "Notice and name the small wins, like a meeting kept or a hard conversation handled well." },
          { text: "Try not to keep score of every misstep. Encouragement goes further than worry." },
          { text: "Take care of yourself too. Family support groups exist because loving someone in recovery is real work." },
        ],
      },
      { type: "h2", text: "If you need help, reach out" },
      {
        type: "ul",
        items: [
          {
            lead: "Sacramento County BHS-SAC:",
            text: "the county's main entry point for mental health and substance use services. Call (916) 875-1055 or toll-free (888) 881-4881, 24 hours a day, 365 days a year. California Relay: 711.",
          },
          {
            lead: "SAMHSA National Helpline:",
            text: "free, confidential treatment referral and information, 24/7. Call 1-800-662-HELP (4357). TTY: 1-800-487-4889.",
          },
          {
            lead: "988 Suicide & Crisis Lifeline:",
            text: "call or text 988, or chat at 988lifeline.org. It helps with mental health, suicide, and substance use concerns.",
          },
          { lead: "In an emergency:", text: "call 911." },
        ],
      },
      { type: "h2", text: "One step into the new year" },
      {
        type: "p",
        text: "You don't have to become someone new on January 1. You only have to take the next right step, and then the one after that. From all of us at Stepping Stone Sober Living, we're wishing you a hopeful, steady new year.",
      },
      { type: "h2", text: "Sources" },
      {
        type: "ul",
        items: [
          { text: "SAMHSA: About recovery", href: "https://www.samhsa.gov/substance-use/recovery/about" },
          { text: "SAMHSA: National Helpline", href: "https://www.samhsa.gov/find-help/helplines/national-helpline" },
          { text: "SAMHSA: 988 Suicide & Crisis Lifeline FAQs", href: "https://www.samhsa.gov/mental-health/988/faqs" },
          {
            text: "Sacramento County Department of Health Services: Behavioral Health Services Screening and Coordination (BHS-SAC)",
            href: "https://dhs.saccounty.gov/us/en/behavioral-health/behavioral-health-services/entry-point/bhs-sac.html",
          },
        ],
      },
    ],
  },
  {
    slug: "staying-steady-through-the-holidays",
    title: "Staying Steady Through the Holidays: A Gentle Guide for Women in Recovery and Their Families",
    date: "2026-11-11",
    excerpt:
      "The weeks between Thanksgiving and New Year's can be beautiful and hard when you're in recovery. Here are simple ideas for staying steady, for women in recovery and the families who love them.",
    image: {
      src: "/images/news/staying-steady-through-the-holidays-snow.webp",
      width: 1200,
      height: 630,
      alt: "Illustration of stepping stones across snow on a starry night, leading to a lit holiday tree, with the title Staying Steady Through the Holidays.",
    },
    body: [
      {
        type: "p",
        text: "The season between Thanksgiving and New Year's can be one of the most beautiful times of the year. It can also be one of the hardest when you're in recovery. There are parties, family gatherings, old traditions, busy schedules and sometimes old hurts that come back up around the table. If you're feeling a little nervous about the weeks ahead, you're not alone, and there's nothing wrong with you. It just means your recovery matters to you.",
      },
      {
        type: "p",
        text: "Here are some simple ideas that women in our community, and the families who love them, have found helpful.",
      },
      { type: "h2", text: "Make a plan before the plans start" },
      {
        type: "p",
        text: "The holidays have a way of filling up fast. Before the invitations roll in, take a few minutes to think about which events feel safe, which ones feel risky, and which ones you can skip this year. It's okay to say no. It's okay to say yes for an hour and leave early.",
      },
      { type: "p", text: "A few things that can help when you do go:" },
      {
        type: "ul",
        items: [
          { text: "Bring your own drink, so there's always something in your hand." },
          { text: "Have your own way home, so you can leave whenever you need to." },
          { text: "Bring a sober friend, or plan a check-in call with your sponsor before and after." },
          { text: 'Know your "exit line" ahead of time, something simple like "I\'ve got an early morning."' },
        ],
      },
      { type: "h2", text: "Keep your routines close" },
      {
        type: "p",
        text: "When the calendar gets crowded, the things that keep us steady are often the first to slip: meetings, sleep, meals, quiet time, a phone call to someone who gets it. Try to protect them like any other appointment. Many recovery meetings stay open through the holidays, and some groups hold special gatherings on the holidays themselves, so you don't have to spend the day alone. If you're traveling, online and phone meetings can go with you.",
      },
      { type: "h2", text: "Give yourself room to feel" },
      {
        type: "p",
        text: "The holidays can bring up grief, loneliness, guilt, or memories of holidays that didn't go well. They can also bring up hope. All of that is normal. Write it down, talk it through, pray, take a walk, or sit with a housemate over a cup of coffee. You don't have to fix every feeling. You only have to get through today without picking up.",
      },
      { type: "h2", text: "For families: what helps" },
      {
        type: "p",
        text: "If someone you love is in recovery, your support means more than you may know. A few gentle ways to show it:",
      },
      {
        type: "ul",
        items: [
          { text: "Ask ahead of time what would make the gathering easier for her." },
          { text: "Offer alcohol-free drinks without making a big deal of it." },
          { text: "Let her leave early without questions or hurt feelings." },
          { text: "Celebrate the person, not just the milestones." },
        ],
      },
      {
        type: "p",
        text: "Families need support too. Al-Anon Family Groups is a Twelve Step fellowship for relatives and friends of people who drink too much, with meetings in person, by phone, online and in its mobile app. Alateen offers the same kind of support for teens ages 13 to 18.",
      },
      { type: "h2", text: "If you need help, reach out" },
      { type: "p", text: "Asking for help is a strength, not a setback. Here are a few free places to start:" },
      {
        type: "ul",
        items: [
          {
            lead: "988 Suicide & Crisis Lifeline:",
            text: "call or text 988, or chat online, any time of day. It's free and confidential, and it helps with mental health and substance use concerns, including when you're worried about someone else.",
          },
          {
            lead: "SAMHSA's National Helpline:",
            text: "a free, confidential treatment referral and information line for individuals and families facing mental health or substance use challenges, open 24 hours a day, every day of the year, in English and Spanish. Call 1-800-662-HELP (4357).",
          },
          {
            lead: "Sacramento County Behavioral Health Services Screening and Coordination (BHS-SAC):",
            text: "the county's main entry point for mental health and substance use services, open 24 hours a day, 365 days a year. Family members and friends can call on someone's behalf. Most services require Medi-Cal eligibility. Call (916) 875-1055 or toll-free (888) 881-4881. California Relay: 711.",
          },
        ],
      },
      { type: "p", text: "If you or someone else is in immediate danger, call 911." },
      { type: "h2", text: "One day at a time, even in December" },
      {
        type: "p",
        text: "The holidays don't have to be perfect to be good. A quiet dinner, a meeting, a phone call, a good night's sleep: these are real gifts. Wherever you are on your journey this season, we're cheering you on.",
      },
      {
        type: "p",
        text: "From all of us at Stepping Stone Sober Living, we wish you a peaceful, sober and hopeful holiday season.",
      },
      { type: "h2", text: "Sources" },
      {
        type: "ul",
        items: [
          { text: "SAMHSA, National Helpline", href: "https://www.samhsa.gov/find-help/helplines/national-helpline" },
          { text: "American Foundation for Suicide Prevention, 988 Suicide & Crisis Lifeline", href: "https://afsp.org/988" },
          {
            text: "Sacramento County Department of Health Services, Behavioral Health Services Screening and Coordination (BHS-SAC)",
            href: "https://dhs.saccounty.gov/us/en/behavioral-health/behavioral-health-services/entry-point/bhs-sac.html",
          },
          {
            text: "Al-Anon Family Groups, Finding a Meeting Is Just a Click Away",
            href: "https://al-anon.org/blog/finding-a-meeting-is-just-a-click-away/",
          },
        ],
      },
    ],
  },
  {
    slug: "recovery-happens-at-the-state-capitol",
    title: "Recovery Happens at the State Capitol",
    date: "2025-09-08",
    excerpt:
      "We spent the day at Recovery Happens at the State Capitol, meeting programs and people from across California who are committed to recovery.",
    image: {
      src: "/images/news/recovery-happens-at-the-state-capitol.webp",
      width: 1200,
      height: 630,
      alt: "Illustration of stepping stones across a lawn at sunset, leading to a domed capitol building, with the title Recovery Happens at the State Capitol.",
    },
    body: [
      {
        type: "p",
        text: "This past week, we had the opportunity to attend Recovery Happens at the State Capitol, and it was an incredible experience. The event brought together people in recovery, their families, and organizations from all across the state to celebrate the power of sobriety and the strength of community.",
      },
      {
        type: "img",
        src: "/images/news/recovery-happens-capitol.jpg",
        width: 1200,
        height: 1600,
        alt: "Four women from Stepping Stone Sober Living standing behind the Stepping Stone information table under a white event tent.",
        caption: "Our table at Recovery Happens.",
      },
      {
        type: "p",
        text: "For us, it was more than just an event—it was a chance to connect. We were able to meet with so many different programs and resources, from treatment providers and sober living networks to job training opportunities and wellness supports. Each conversation reminded us that no one has to walk the path of recovery alone; there are countless people and organizations committed to helping.",
      },
      {
        type: "p",
        text: "It was inspiring to see the Capitol grounds filled with hope, encouragement, and proof that recovery is possible. We left feeling grateful, energized, and motivated to continue supporting the women in our homes as they build new lives in sobriety.",
      },
    ],
  },
  {
    slug: "why-choose-sober-living",
    title: "Why Choose Sober Living? The Benefits of Stepping Stone Sober Living in Sacramento",
    date: "2025-08-28",
    excerpt:
      "Recovery doesn't end when treatment does. Here is why a structured, supportive sober living home can make the transition back to everyday life easier.",
    image: {
      src: "/images/news/why-choose-sober-living.webp",
      width: 1200,
      height: 630,
      alt: "Illustration of stepping stones across a still lake at dawn, leading to a small home with a lit window, with the title Why Choose Sober Living?",
    },
    body: [
      {
        type: "p",
        text: "Recovery doesn’t end when treatment does—it’s a lifelong journey. For many people, the transition back into everyday life after rehab can feel overwhelming. That’s where Stepping Stone Sober Living in Sacramento, California comes in. Our homes provide a structured, supportive, and safe environment that helps women build the foundation for lasting sobriety.",
      },
      {
        type: "p",
        text: "If you’re wondering why sober living is the right choice, here are the top reasons to take this important step toward long-term recovery.",
      },
      { type: "h2", text: "1. A safe and supportive environment" },
      {
        type: "p",
        text: "At Stepping Stone Sober Living, we provide clean, fully furnished homes in Sacramento and nearby areas like Roseville and Rio Linda. Every property is substance-free and designed to give residents the security and stability they need. With safe surroundings and accountability, women can focus on rebuilding their lives without distractions or triggers.",
      },
      { type: "h2", text: "2. Structure that encourages independence" },
      {
        type: "p",
        text: "Sober living bridges the gap between treatment and independent living. Our homes balance freedom and accountability—you can work, attend school, and care for your family, while also following structured guidelines that support recovery. House rules, curfews, and meeting attendance requirements help reinforce healthy habits without taking away your independence.",
      },
      { type: "h2", text: "3. Community and peer support" },
      {
        type: "p",
        text: "Recovery can feel lonely, but at Stepping Stone you’re never alone. Our sober living homes foster a community of women who understand and support one another. Whether it’s attending meetings together, sharing experiences, or simply having someone to talk to, the bonds built here often last a lifetime.",
      },
      { type: "h2", text: "4. Accountability that builds strength" },
      {
        type: "p",
        text: "We know accountability is essential to maintaining sobriety. That’s why we encourage participation in recovery programs, sponsorships, and community involvement. With regular check-ins and peer accountability, residents stay motivated and focused on their recovery journey.",
      },
      { type: "h2", text: "5. Transitional housing for moms" },
      {
        type: "p",
        text: "One of the things that sets Stepping Stone apart is our commitment to supporting mothers in recovery. We offer housing options where women can live with their children, creating a safe space to heal and rebuild family life while staying focused on sobriety.",
      },
      { type: "h2", text: "6. Building life skills for the future" },
      {
        type: "p",
        text: "Sober living is more than just housing—it’s about preparing for independence. Residents at Stepping Stone gain practical life skills like budgeting, managing responsibilities, and developing healthier routines. These skills provide the tools necessary for success long after leaving our program.",
      },
      { type: "h2", text: "7. Long-term recovery success" },
      {
        type: "p",
        text: "Studies consistently show that people who live in sober living homes after treatment have higher rates of sustained sobriety than those who return directly to their old environments. By choosing Stepping Stone Sober Living, you’re giving yourself the best chance at lasting recovery.",
      },
      { type: "h2", text: "Conclusion" },
      {
        type: "p",
        text: "Sober living isn’t just about having a safe place to stay—it’s about creating a strong foundation for the future. At Stepping Stone Sober Living in Sacramento, we provide the structure, support, and community you need to thrive in recovery.",
      },
      {
        type: "p",
        text: "If you or a loved one is ready to take the next step, Stepping Stone Sober Living is here to help you build a new life of stability, growth, and freedom from addiction.",
      },
    ],
  },
];

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
