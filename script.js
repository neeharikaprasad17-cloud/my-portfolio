const sections = document.querySelectorAll(
    '.about, .projects, .skills, .contact'
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.15
});

sections.forEach((section) => {
    section.classList.add('reveal');
    observer.observe(section);
});
document.querySelectorAll(".project-card").forEach(card => {
    if (card.querySelector(".epoch-image")) {
        card.addEventListener("click", () => {
            window.location.href = "projects/epoch.html";
        });
    }
});
// LIGHT SWITCH MUSIC INTERACTION
const musicWaveform = document.getElementById("musicWaveform");
const portfolioMusic = document.getElementById("portfolioMusic");
const musicHint = document.querySelector(".music-hint");

let soundUnlocked = false;

if (musicWaveform && portfolioMusic) {

    // First click unlocks audio
    musicWaveform.addEventListener("click", async () => {
        soundUnlocked = true;

        portfolioMusic.currentTime = 8;

        try {
            await portfolioMusic.play();
            if (musicHint) musicHint.textContent = "♪ HOVER TO LISTEN";
        } catch (error) {
            console.error("Music error:", error);
        }
    });

    // Hover plays from 0:08
    musicWaveform.addEventListener("mouseenter", async () => {
        if (!soundUnlocked) return;

        portfolioMusic.currentTime = 8;

        try {
            await portfolioMusic.play();
        } catch (error) {
            console.error("Music error:", error);
        }
    });

    // Leaving pauses
    musicWaveform.addEventListener("mouseleave", () => {
        portfolioMusic.pause();
        portfolioMusic.currentTime = 8;
    });

    // Stop at 1:04
    portfolioMusic.addEventListener("timeupdate", () => {
        if (portfolioMusic.currentTime >= 64) {
            portfolioMusic.pause();
            portfolioMusic.currentTime = 8;
        }
    });
}
// Musical notes for the project cards
const projectCards = document.querySelectorAll(".project-card");

const swaraFrequencies = [
    261.63, // Sa
    293.66, // Re
    329.63, // Ga
    349.23, // Ma
    392.00  // Pa
];

let swaraAudioContext;


function playSwara(frequency) {
    if (!swaraAudioContext ||
        swaraAudioContext.state !== "running") return;

    const oscillator = swaraAudioContext.createOscillator();
    const gain = swaraAudioContext.createGain();
    oscillator.type = "triangle";
    oscillator.frequency.value = frequency;

    const now = swaraAudioContext.currentTime;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.16, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

    // Connect the sound to the speakers
    oscillator.connect(gain);
    gain.connect(swaraAudioContext.destination);

    oscillator.start(now);
    oscillator.stop(now + 1.5);
}


// Enable note playback after the visitor interacts once
document.addEventListener("pointerdown", async () => {
    if (!swaraAudioContext) {
        swaraAudioContext = new AudioContext();
    }

    if (swaraAudioContext.state === "suspended") {
        await swaraAudioContext.resume();
    }
}, { once: true });

projectCards.forEach((card, index) => {
    const frequency = swaraFrequencies[index];

    if (!frequency) return;

    card.addEventListener("mouseenter", () => {
        playSwara(frequency);
    });

    card.addEventListener("focusin", () => {
        playSwara(frequency);
    });
});

/* ==========================================
   TRACE — INTERACTIVE HOME FLOW
   Six screens with contextual annotations
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const homeScreens = [
        {
            image: "../home-flow-01.png",
            title: "Monthly Project Calendar",
            subtitle: "A calendar-based overview of project decisions, changes and updates.",
            features: [
                {
                    name: "Project filters",
                    description: "The left sidebar allows users to narrow information by time range, project and team.",
                    why: "Helps users find updates relevant to a particular project or team instead of searching through all activity.",
                    x: 12, y: 48
                },
                {
                    name: "Visual event markers",
                    description: "Different shapes and colours represent Decisions, Changes, Feedback, Milestones, Problems and Resolved items on their respective dates.",
                    why: "Makes different types of project activity easy to recognise directly within the calendar.",
                    x: 52, y: 43
                },
                {
                    name: "Event context panel",
                    description: "The right panel presents the selected event's category, what happened, why it happened, people involved, what changed and its current state.",
                    why: "Keeps the reasoning and people behind a project update accessible alongside the calendar.",
                    x: 90, y: 50
                },
                {
                    name: "Calendar navigation",
                    description: "Users can switch between Calendar, Timeline and Analytics, and change between Month and Year views.",
                    why: "Provides different ways to explore the same project information according to the user's needs.",
                    x: 63, y: 14
                }
            ]
        },

        {
            image: "../home-flow-02.png",
            title: "Project Timeline",
            subtitle: "A chronological view of project activities and updates.",
            
features: [
    {
        name: "Choose an action",
        description: "Users can initiate an event-related action through the Choose Action menu, with options to Add, Edit, Delete, Share or Download.",
        why: "Keeps common event-management actions accessible within the calendar instead of making users navigate elsewhere.",
        x: 55,
        y: 33
    },
    {
        name: "Categorise the event",
        description: "The event type selector lets users classify an update as a Decision, Change, Feedback, Milestone, Problem or Resolved item.",
        why: "Creates a consistent way to organise project updates and recognise their significance.",
        x: 56,
        y: 42
    },
    {
        name: "Add project context",
        description: "The Add Context area gives users space to describe what happened and record information associated with the event.",
        why: "Capturing context alongside an update helps preserve the reasoning behind project activities.",
        x: 55,
        y: 48
    },
    {
        name: "Involve team members",
        description: "The People Involved selector allows users to associate relevant team members with the event.",
        why: "Makes ownership and participation visible, helping others understand who contributed to an update.",
        x: 61,
        y: 55
    },
    {
        name: "Request approval",
        description: "The Request Approval action allows users to send the event for approval.",
        why: "Supports a more structured process for reviewing and confirming important project updates.",
        x: 53,
        y: 56
    },
    {
        name: "AI project assistant",
        description: "The expanded AI Assistant offers suggested prompts and a conversational input to help users find project updates and missing context.",
        why: "Makes project information easier to explore through natural-language questions.",
        x: 48,
        y: 78
    }
]

        },

        {
            image: "../home-flow-03.png",
            title: "Yearly Project Calendar",
            subtitle: "A broader overview of project activity across the year.",
            features: [
                {
                    name: "Yearly overview",
                    description: "The calendar switches from a monthly view to a year-based summary, organising project activity by month.",
                    why: "Helps users understand project activity across a longer period.",
                    x: 54, y: 25
                },
                {
                    name: "Monthly summaries",
                    description: "Each monthly row displays the number of projects and events recorded during that month.",
                    why: "Makes it easier to compare activity between months without opening each one.",
                    x: 67, y: 40
                },
                {
                    name: "View More",
                    description: "Each monthly entry includes a View More action to return to its detailed calendar view.",
                    why: "Connects the yearly overview with the individual monthly activity.",
                    x: 87, y: 40
                },
                {
                    name: "AI Assistant",
                    description: "The expanded assistant provides suggested prompts and a space to ask questions about project information.",
                    why: "Offers a conversational way to find updates and understand missing project context.",
                    x: 68, y: 86
                }
            ]
        },

        {
            image: "../home-flow-04.png",
            title: "Calendar with Expanded Tools",
            subtitle: "Additional filtering, activity status and conversational project assistance.",
            features: [
                {
                    name: "Advanced filters",
                    description: "The sidebar expands the filtering options with project, team and time-range selections.",
                    why: "Helps users narrow down information when working across multiple projects.",
                    x: 12, y: 39
                },
                {
                    name: "Event type and status",
                    description: "Users can identify event categories and distinguish statuses such as Confirmed, Assumed, Under Discussion and Unknown.",
                    why: "Makes both the type and certainty of project information easier to understand.",
                    x: 8, y: 38
                },
                {
                    name: "AI Assistant workspace",
                    description: "The assistant opens into a larger conversational workspace with suggested prompts and an input field.",
                    why: "Gives users a dedicated way to ask about project updates and missing information.",
                    x: 48, y: 85
                },
                
            ]
        },

        {
            image: "../home-flow-05.png",
            title: "Project Analytics — Month",
            subtitle: "Insights into monthly project progress, activity trends and knowledge gaps.",
            features: [
                {
                    name: "Project health indicators",
                    description: "Summary cards display active projects, project completion, incomplete handoffs and overdue items.",
                    why: "Helps users quickly identify the overall state of their projects and areas needing attention.",
                    x: 49, y: 20
                },
                {
                    name: "Project activity trends",
                    description: "A line chart visualises the different event categories across the selected dates.",
                    why: "Helps users recognise patterns and changes in project activity over time.",
                    x: 49, y: 55
                },
                {
                    name: "Project progress",
                    description: "Progress bars display the completion level of the selected project.",
                    why: "Makes project progress visible and easier to monitor.",
                    x: 48, y: 78
                },
                {
                    name: "Knowledge gaps",
                    description: "The section highlights missing project rationale that has not been documented.",
                    why: "Draws attention to missing context that could affect future understanding and handoffs.",
                    x: 48, y: 96
                }
            ]
        },

        {
            image: "../home-flow-06.png",
            title: "Project Analytics — Year",
            subtitle: "A year-long view of project trends, progress and missing information.",
            features: [
                {
                    name: "Yearly project indicators",
                    description: "Summary cards show active projects, completion, incomplete handoffs and overdue items for the yearly view.",
                    why: "Provides a broader picture of project health across the year.",
                    x: 48, y: 14
                },
                {
                    name: "Annual activity trends",
                    description: "The trend chart plots different event categories across the months from January to December.",
                    why: "Helps users identify how project activity changes throughout the year.",
                    x: 48, y: 38
                },
                {
                    name: "Project-wise progress",
                    description: "Individual project progress bars display completion levels for multiple projects.",
                    why: "Makes it easier to compare progress and spot projects that may need attention.",
                    x: 48, y: 62
                },
                {
                    name: "Knowledge gaps",
                    description: "The yearly view lists missing research, technical documentation and project rationale across different projects.",
                    why: "Helps teams identify information that still needs to be captured to support continuity.",
                    x: 48, y: 90
                }
            ]
        }
    ];

    const image = document.getElementById("homeFlowImage");
    const title = document.getElementById("homeFlowTitle");
    if (!image || !title) return;
    const subtitle = document.getElementById("homeFlowSubtitle");
    const count = document.getElementById("homeFlowCount");
    const hotspots = document.getElementById("homeFlowHotspots");
    const featureList = document.getElementById("homeFlowFeatureList");

    const featureNumber = document.getElementById("homeFlowFeatureNumber");
    const featureTitle = document.getElementById("homeFlowFeatureTitle");
    const featureDescription = document.getElementById("homeFlowFeatureDescription");
    const featureWhy = document.getElementById("homeFlowFeatureWhy");

    const previous = document.getElementById("homeFlowPrev");
    const next = document.getElementById("homeFlowNext");

    const screenButtons = document.querySelectorAll("[data-home-screen]");

    let currentScreen = 0;

    function selectFeature(index) {
        const feature = homeScreens[currentScreen].features[index];

        featureNumber.textContent =
            "FEATURE " + String(index + 1).padStart(2, "0");

        featureTitle.textContent = feature.name;
        featureDescription.textContent = feature.description;
        featureWhy.textContent = feature.why;

        featureList.querySelectorAll("button").forEach((button, i) => {
            button.classList.toggle("active", i === index);
        });

        hotspots.querySelectorAll("button").forEach((button, i) => {
            button.classList.toggle("active", i === index);
        });
    }

    function renderScreen(index) {
        currentScreen = (index + homeScreens.length) % homeScreens.length;

        const screen = homeScreens[currentScreen];

        image.src = screen.image;
        image.alt = screen.title;

        title.textContent = screen.title;
        subtitle.textContent = screen.subtitle;

        count.textContent =
            String(currentScreen + 1).padStart(2, "0") + " / 06";

        featureList.innerHTML = "";
        hotspots.innerHTML = "";

        screen.features.forEach((feature, i) => {

            const option = document.createElement("button");
            option.className = "trace-home-feature-option";

            const number = document.createElement("span");
            number.textContent = String(i + 1).padStart(2, "0");

            const label = document.createElement("span");
            label.textContent = feature.name;

            const arrow = document.createElement("span");
            arrow.textContent = "›";

            option.append(number, label, arrow);
            option.addEventListener("click", () => selectFeature(i));

            featureList.appendChild(option);

            const marker = document.createElement("button");
            marker.className = "trace-home-hotspot";
            marker.textContent = i + 1;

            marker.style.left = feature.x + "%";
            marker.style.top = feature.y + "%";

            marker.setAttribute("aria-label", feature.name);

            marker.addEventListener("click", () => selectFeature(i));

            hotspots.appendChild(marker);
        });

        screenButtons.forEach((button, i) => {
            button.classList.toggle("active", i === currentScreen);
        });

        selectFeature(0);
    }

    if (previous) {
    previous.addEventListener("click", () => {
        renderScreen(currentScreen - 1);
    });
}

    if (next) {
    next.addEventListener("click", () => {
        renderScreen(currentScreen + 1);
    });
}

    screenButtons.forEach(button => {
        button.addEventListener("click", () => {
            renderScreen(Number(button.dataset.homeScreen));
        });
    });

    renderScreen(0);

});

/* ==========================================
   TRACE — PROJECT GUIDE INTERACTIVE FLOW
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const guideScreens = [
        {
            image: "../guide-flow-01.png",
            title: "Project Guide Dashboard",
            subtitle: "An overview of projects, progress and essential project knowledge.",
            features: [
                {
                    name: "Project overview",
                    description: "Summary cards display active projects, projects needing attention, knowledge gaps and incomplete handoffs.",
                    why: "Helps users quickly understand the overall state of their projects and identify areas that need attention.",
                    x: 48, y: 17
                },
                {
                    name: "Project cards",
                    description: "Each card presents a project's name, status, description and current progress, with an option to explore its DNA.",
                    why: "Makes important project information accessible without opening every project individually.",
                    x: 49, y: 40
                },
                {
                    name: "Filters",
                    description: "Users can narrow projects using time range, team, priorities and status filters.",
                    why: "Helps users find relevant projects based on their current needs.",
                    x: 9, y: 43
                },
                {
                    name: "Quick Access and Upcoming",
                    description: "The right panel provides shortcuts to recently viewed items, My Projects and handoff documents, alongside upcoming projects.",
                    why: "Keeps frequently needed resources and upcoming work easy to reach.",
                    x: 88, y: 23
                },
                {
                    name: "AI Assistant",
                    description: "The assistant offers suggested prompts and a conversational input for exploring project updates and missing context.",
                    why: "Provides another way to find and understand project information.",
                    x: 49, y: 87
                }
            ]
        },

        {
            image: "../guide-flow-02.png",
            title: "My Projects",
            subtitle: "A focused view of projects and their current status.",
            features: [
                {
                    name: "Project filters",
                    description: "The sidebar provides time range, team, priority and status filters to narrow the project list.",
                    why: "Allows users to quickly locate projects that match specific criteria.",
                    x: 9, y: 48
                },
                {
                    name: "Project information cards",
                    description: "Cards summarise each project with its name, short description, current status and an Explore DNA action.",
                    why: "Makes it easier to scan projects and access their underlying knowledge.",
                    x: 48, y: 37
                },
                {
                    name: "Project status",
                    description: "Status labels distinguish projects that are in progress from those that are completed.",
                    why: "Communicates project progress at a glance.",
                    x: 36, y: 38
                },
                {
                    name: "AI Assistant",
                    description: "The assistant provides suggested questions and a space to ask about project information.",
                    why: "Helps users explore project updates and find missing context without manually searching through every card.",
                    x: 48, y: 78
                },
                {
                    name: "Quick Access",
                    description: "Recently viewed items, My Projects and Handoff Documents are available in the right-side panel.",
                    why: "Reduces the effort required to return to important project resources.",
                    x: 88, y: 22
                }
            ]
        },

        {
            image: "../guide-flow-03.png",
            title: "Project DNA — Overview",
            subtitle: "A consolidated view of a project's purpose, progress and context.",
            features: [
                {
                    name: "Project information",
                    description: "The top summary cards display project type, goals, project owner and last update.",
                    why: "Provides essential project information in one easy-to-scan area.",
                    x: 48, y: 15
                },
                {
                    name: "About, Purpose and Goals",
                    description: "These sections explain the project background, purpose, values and intended goals.",
                    why: "Preserves the reasoning behind a project so that people can understand not just what is being done, but why.",
                    x: 48, y: 32
                },
                {
                    name: "Progress, Events and People",
                    description: "These cards bring together project completion, important event updates and the people involved.",
                    why: "Connects progress with the activities and contributors behind it.",
                    x: 48, y: 49
                },
                {
                    name: "Recent Activities",
                    description: "A chronological list presents recent project updates, including received assets, layout changes and feedback.",
                    why: "Helps users catch up on what has happened without searching through separate conversations.",
                    x: 33, y: 65
                },
                {
                    name: "Knowledge Gaps",
                    description: "The section highlights missing design rationale, incomplete user research and pending product details.",
                    why: "Makes missing project information visible so it can be addressed and documented.",
                    x: 65, y: 65
                },
                {
                    name: "AI Assistant",
                    description: "The assistant remains available to help users explore project information through suggested prompts and questions.",
                    why: "Makes the consolidated project knowledge easier to navigate and understand.",
                    x: 48, y: 90
                }
            ]
        },

        {
            image: "../guide-flow-04.png",
            title: "Project DNA — Blueprint",
            subtitle: "A structured breakdown of the knowledge that shapes a project.",
            features: [
                {
                    name: "Project progress bar",
                    description: "A visual progress indicator sits above the blueprint sections.",
                    why: "Helps users understand their position while exploring the project's structured information.",
                    x: 48, y: 12
                },
                {
                    name: "Knowledge categories",
                    description: "The blueprint is organised into About, Context, Documents, People, Updates and Current.",
                    why: "Groups different kinds of project knowledge into clear, easy-to-navigate categories.",
                    x: 48, y: 18
                },
                {
                    name: "The Beginning",
                    description: "The first stage captures the project's origin, brief, problem statement and target audience.",
                    why: "Preserves the initial context behind why the project was started.",
                    x: 49, y: 29
                },
                {
                    name: "The Purpose",
                    description: "This stage explains the project's purpose, core values, intended impact and the problem it addresses.",
                    why: "Helps new team members understand the reasoning and intent behind the work.",
                    x: 49, y: 48
                },
                {
                    name: "The Vision",
                    description: "This section describes the long-term vision, brand aspirations and desired future.",
                    why: "Keeps the project's intended direction visible as work progresses.",
                    x: 49, y: 66
                },
                {
                    name: "The Approach",
                    description: "This stage explains how the project aims to achieve its vision, including material sourcing, design, production and customer experience.",
                    why: "Documents the thinking and methods guiding project decisions.",
                    x: 49, y: 83
                },
                {
                    name: "The Outcome",
                    description: "The final stage describes the expected deliverables, impact and success indicators.",
                    why: "Makes the intended results and measures of success clear.",
                    x: 49, y: 96
                }
            ]
        }
    ];

    const image = document.getElementById("guideFlowImage");
    const title = document.getElementById("guideFlowTitle");
    const subtitle = document.getElementById("guideFlowSubtitle");
    const count = document.getElementById("guideFlowCount");
    const hotspots = document.getElementById("guideFlowHotspots");
    const featureList = document.getElementById("guideFlowFeatureList");

    const featureNumber = document.getElementById("guideFlowFeatureNumber");
    const featureTitle = document.getElementById("guideFlowFeatureTitle");
    const featureDescription = document.getElementById("guideFlowFeatureDescription");
    const featureWhy = document.getElementById("guideFlowFeatureWhy");

    const previous = document.getElementById("guideFlowPrev");
    const next = document.getElementById("guideFlowNext");

    const screenButtons = document.querySelectorAll("[data-guide-screen]");

    if (!image || !previous || !next) return;

    let currentScreen = 0;

    function selectGuideFeature(index) {
        const feature = guideScreens[currentScreen].features[index];

        featureNumber.textContent =
            "FEATURE " + String(index + 1).padStart(2, "0");

        featureTitle.textContent = feature.name;
        featureDescription.textContent = feature.description;
        featureWhy.textContent = feature.why;

        featureList.querySelectorAll("button").forEach((button, i) => {
            button.classList.toggle("active", i === index);
        });

        hotspots.querySelectorAll("button").forEach((button, i) => {
            button.classList.toggle("active", i === index);
        });
    }

    function renderGuideScreen(index) {
        currentScreen = (index + guideScreens.length) % guideScreens.length;

        const screen = guideScreens[currentScreen];

        image.src = screen.image;
        image.alt = screen.title;
        title.textContent = screen.title;
        subtitle.textContent = screen.subtitle;

        count.textContent =
            String(currentScreen + 1).padStart(2, "0") + " / 04";

        featureList.innerHTML = "";
        hotspots.innerHTML = "";

        screen.features.forEach((feature, i) => {

            const option = document.createElement("button");
            option.className = "trace-home-feature-option";

            const number = document.createElement("span");
            number.textContent = String(i + 1).padStart(2, "0");

            const label = document.createElement("span");
            label.textContent = feature.name;

            const arrow = document.createElement("span");
            arrow.textContent = "›";

            option.append(number, label, arrow);
            option.addEventListener("click", () => selectGuideFeature(i));

            featureList.appendChild(option);

            const marker = document.createElement("button");
            marker.className = "trace-home-hotspot";
            marker.textContent = i + 1;
            marker.style.left = feature.x + "%";
            marker.style.top = feature.y + "%";
            marker.setAttribute("aria-label", feature.name);

            marker.addEventListener("click", () => selectGuideFeature(i));

            hotspots.appendChild(marker);
        });

        screenButtons.forEach((button, i) => {
            button.classList.toggle("active", i === currentScreen);
        });

        selectGuideFeature(0);
    }

    previous.addEventListener("click", () => {
        renderGuideScreen(currentScreen - 1);
    });

    next.addEventListener("click", () => {
        renderGuideScreen(currentScreen + 1);
    });

    screenButtons.forEach(button => {
        button.addEventListener("click", () => {
            renderGuideScreen(Number(button.dataset.guideScreen));
        });
    });

    renderGuideScreen(0);

});

/* TRACE — PEOPLE FLOW INTERACTIVE WALKTHROUGH */

document.addEventListener("DOMContentLoaded", function () {
    const screens = [
        {
            image: "../people-flow-01.png",
            title: "UI/UX Team",
            subtitle: "Explore the team lead, responsibilities and team structure.",
            features: [
                {
                    name: "Team Lead Profile",
                    description: "Displays Aarav Mehta's profile, role and responsibilities.",
                    why: "Helps team members identify the person leading the team.",
                    x: 46, y: 35
                },
                {
                    name: "Messages and Contact",
                    description: "Provides quick actions to message or contact the team lead.",
                    why: "Makes communication and collaboration easier.",
                    x: 88, y: 35
                },
                {
                    name: "Responsibilities",
                    description: "Outlines the team lead's management, design review and coordination responsibilities.",
                    why: "Clarifies ownership and expectations within the team.",
                    x: 29, y: 62
                },
                {
                    name: "Expertise",
                    description: "Highlights skills such as user research, interaction design, wireframing and usability testing.",
                    why: "Makes the team's areas of expertise easier to understand.",
                    x: 62, y: 62
                },
                {
                    name: "Projects",
                    description: "Lists the projects associated with the team lead.",
                    why: "Connects people with the work they contribute to.",
                    x: 83, y: 62
                },
                {
                    name: "Team Hierarchy",
                    description: "Shows the reporting structure and connections between the team lead and team members.",
                    why: "Helps users understand roles and relationships.",
                    x: 49, y: 89
                }
            ]
        },
        {
            image: "../people-flow-02.png",
            title: "People Dashboard",
            subtitle: "Discover teams and explore people across the organisation.",
            features: [
                {
                    name: "Team Directory",
                    description: "Displays departments such as UI/UX, IT, Graphic Design, Marketing, Finance and more.",
                    why: "Provides a central place to discover teams.",
                    x: 49, y: 43
                },
                {
                    name: "Team Information",
                    description: "Each team card includes a short description of its work and responsibilities.",
                    why: "Helps users understand each department.",
                    x: 49, y: 47
                },
                {
                    name: "Team Leads",
                    description: "Identifies the lead responsible for each department.",
                    why: "Makes ownership and points of contact easier to identify.",
                    x: 49, y: 65
                },
                {
                    name: "Team Members",
                    description: "Member portraits give a quick visual indication of the people in each team.",
                    why: "Makes the organisation feel more connected.",
                    x: 49, y: 71
                },
                {
                    name: "Team Filter",
                    description: "Allows users to filter the directory by department.",
                    why: "Helps users find a particular team quickly.",
                    x: 10, y: 40
                },
                {
                    name: "Quick Access",
                    description: "Provides shortcuts to recently viewed people, My Team and Saved People, along with recently joined colleagues.",
                    why: "Makes it easier to revisit important people and discover colleagues.",
                    x: 88, y: 23
                }
            ]
        }
    ];

    const $ = id => document.getElementById(id);

    const image = $("peopleFlowImage");
    const hotspots = $("peopleFlowHotspots");
    const featureList = $("peopleFlowFeatureList");

    if (!image || !hotspots || !featureList) return;

    let current = 0;

    function selectFeature(index) {
        const feature = screens[current].features[index];

        $("peopleFlowFeatureNumber").textContent =
            "FEATURE " + String(index + 1).padStart(2, "0");

        $("peopleFlowFeatureTitle").textContent = feature.name;
        $("peopleFlowFeatureDescription").textContent = feature.description;
        $("peopleFlowFeatureWhy").textContent = feature.why;

        featureList.querySelectorAll("button").forEach((button, i) => {
            button.classList.toggle("active", i === index);
        });

        hotspots.querySelectorAll("button").forEach((button, i) => {
            button.classList.toggle("active", i === index);
        });
    }

    function render(index) {
        current = (index + screens.length) % screens.length;
        const screen = screens[current];

        image.src = screen.image;
        image.alt = screen.title;
        $("peopleFlowTitle").textContent = screen.title;
        $("peopleFlowSubtitle").textContent = screen.subtitle;
        $("peopleFlowCount").textContent = `0${current + 1} / 02`;

        featureList.innerHTML = "";
        hotspots.innerHTML = "";

        screen.features.forEach((feature, i) => {
            const option = document.createElement("button");
            option.className = "trace-home-feature-option";
            option.innerHTML =
                `<span>${String(i + 1).padStart(2, "0")}</span>
                 <span>${feature.name}</span><span>›</span>`;
            option.addEventListener("click", () => selectFeature(i));
            featureList.appendChild(option);

            const marker = document.createElement("button");
            marker.className = "trace-home-hotspot";
            marker.textContent = i + 1;
            marker.style.left = feature.x + "%";
            marker.style.top = feature.y + "%";
            marker.setAttribute("aria-label", feature.name);
            marker.addEventListener("click", () => selectFeature(i));
            hotspots.appendChild(marker);
        });

        document.querySelectorAll("[data-people-screen]").forEach(button => {
            button.classList.toggle(
                "active",
                Number(button.dataset.peopleScreen) === current
            );
        });

        selectFeature(0);
    }

    $("peopleFlowPrev").addEventListener("click", () => render(current - 1));
    $("peopleFlowNext").addEventListener("click", () => render(current + 1));

    document.querySelectorAll("[data-people-screen]").forEach(button => {
        button.addEventListener("click", () => {
            render(Number(button.dataset.peopleScreen));
        });
    });

    render(0);
});

/* TRACE — COMMUNITY FLOW */

document.addEventListener("DOMContentLoaded", function () {
    const screens = [
        {
            image: "../community-flow-01.png",
            title: "My Profile",
            subtitle: "A personal space to showcase work, interests and creative milestones.",
            features: [
                {
                    name: "Profile Overview",
                    description: "Displays the user's profile photo, name and short introduction.",
                    why: "Gives colleagues a quick understanding of who the person is.",
                    x: 49, y: 28
                },
                {
                    name: "Skills and Interests",
                    description: "Highlights personal skills and interests such as UX strategy, interaction design, photography and travelling.",
                    why: "Helps colleagues discover shared interests and areas of expertise.",
                    x: 65, y: 35
                },
              
                {
                    name: "Personal Updates",
                    description: "Displays posts shared by the user, including descriptions and visual project work.",
                    why: "Creates a space to document and showcase ongoing work.",
                    x: 55, y: 60
                },
                {
                    name: "Post Interactions",
                    description: "Users can like, comment on, appreciate and save posts.",
                    why: "Encourages recognition and interaction between colleagues.",
                    x: 48, y: 75
                },
                
            ]
        },
        {
            image: "../community-flow-02.png",
            title: "Community Feed",
            subtitle: "Discover updates and creative work shared across the organisation.",
            features: [
                {
                    name: "Community Posts",
                    description: "Displays updates shared by colleagues, including their profiles, captions and visual work.",
                    why: "Helps employees discover what others are working on.",
                    x: 52, y: 43
                },
                {
                    name: "Post Categories",
                    description: "Allows users to browse All Posts, Department posts or Individual posts.",
                    why: "Makes it easier to explore relevant updates.",
                    x: 40, y: 20
                },
                {
                    name: "Team and Project Filters",
                    description: "The sidebar provides filters for teams, projects and people.",
                    why: "Helps users narrow down the feed to relevant content.",
                    x: 12, y: 40
                },
                {
                    name: "Post Interactions",
                    description: "Users can like, comment on, appreciate and save community posts.",
                    why: "Makes sharing more engaging and encourages feedback.",
                    x: 51, y: 60
                },
              
                {
                    name: "Quick Access",
                    description: "Provides shortcuts to saved posts and liked posts.",
                    why: "Makes it easy to revisit meaningful community content.",
                    x: 89, y: 48
                }
            ]
        }
    ];

    const $ = id => document.getElementById(id);

    const image = $("communityFlowImage");
    const hotspots = $("communityFlowHotspots");
    const featureList = $("communityFlowFeatureList");

    if (!image || !hotspots || !featureList) return;

    let current = 0;

    function selectFeature(index) {
        const feature = screens[current].features[index];

        $("communityFlowFeatureNumber").textContent =
            "FEATURE " + String(index + 1).padStart(2, "0");

        $("communityFlowFeatureTitle").textContent = feature.name;
        $("communityFlowFeatureDescription").textContent = feature.description;
        $("communityFlowFeatureWhy").textContent = feature.why;

        featureList.querySelectorAll("button").forEach((button, i) => {
            button.classList.toggle("active", i === index);
        });

        hotspots.querySelectorAll("button").forEach((button, i) => {
            button.classList.toggle("active", i === index);
        });
    }

    function render(index) {
        current = (index + screens.length) % screens.length;
        const screen = screens[current];

        image.src = screen.image;
        image.alt = screen.title;
        $("communityFlowTitle").textContent = screen.title;
        $("communityFlowSubtitle").textContent = screen.subtitle;
        $("communityFlowCount").textContent = `0${current + 1} / 02`;

        featureList.innerHTML = "";
        hotspots.innerHTML = "";

        screen.features.forEach((feature, i) => {
            const option = document.createElement("button");
            option.className = "trace-home-feature-option";
            option.innerHTML =
                `<span>${String(i + 1).padStart(2, "0")}</span>
                 <span>${feature.name}</span><span>›</span>`;
            option.addEventListener("click", () => selectFeature(i));
            featureList.appendChild(option);

            const marker = document.createElement("button");
            marker.className = "trace-home-hotspot";
            marker.textContent = i + 1;
            marker.style.left = feature.x + "%";
            marker.style.top = feature.y + "%";
            marker.setAttribute("aria-label", feature.name);
            marker.addEventListener("click", () => selectFeature(i));
            hotspots.appendChild(marker);
        });

        document.querySelectorAll("[data-community-screen]").forEach(button => {
            button.classList.toggle(
                "active",
                Number(button.dataset.communityScreen) === current
            );
        });

        selectFeature(0);
    }

    $("communityFlowPrev").addEventListener("click", () => render(current - 1));
    $("communityFlowNext").addEventListener("click", () => render(current + 1));

    document.querySelectorAll("[data-community-screen]").forEach(button => {
        button.addEventListener("click", () => {
            render(Number(button.dataset.communityScreen));
        });
    });

    render(0);
});


/* TRACE — INTERACTIVE INFINITE GALLERY */

document.addEventListener("DOMContentLoaded", () => {
    const track = document.getElementById("traceGalleryTrack");
    if (!track) return;

    const originalCards = Array.from(
        track.querySelectorAll(".trace-gallery-card")
    );

    if (!originalCards.length) return;

    const filters = document.querySelectorAll("[data-gallery-filter]");

    const prevButton =
        document.getElementById("galleryPrev") ||
        document.querySelector("[data-gallery-prev]");

    const nextButton =
        document.getElementById("galleryNext") ||
        document.querySelector("[data-gallery-next]");

    let marquee;
    let group1;
    let animation;

    function buildGallery(filter = "all") {
        const visibleCards = originalCards.filter(card => {
            const group = card.dataset.group;
            return filter === "all" || group === filter;
        });

        track.innerHTML = "";

        marquee = document.createElement("div");
        marquee.className = "trace-gallery-marquee";

        group1 = document.createElement("div");
        group1.className = "trace-gallery-group";

        visibleCards.forEach(card => {
            group1.appendChild(card);
        });

        const group2 = group1.cloneNode(true);
        group2.setAttribute("aria-hidden", "true");

        marquee.appendChild(group1);
        marquee.appendChild(group2);
        track.appendChild(marquee);

        marquee.style.animation = "none";
        void marquee.offsetWidth;
        marquee.style.animation = "";

        animation = null;

        // Pause automatically on hover
        track.onmouseenter = () => {
            marquee.classList.add("paused");
        };

        track.onmouseleave = () => {
            marquee.classList.remove("paused");
        };
    }

    // CATEGORY FILTERS
    filters.forEach(button => {
        button.addEventListener("click", () => {
            const selected = button.dataset.galleryFilter;

            filters.forEach(item => item.classList.remove("active"));
            button.classList.add("active");

            buildGallery(selected);
        });
    });

    // Move gallery left or right
    function moveGallery(direction) {
        if (!marquee) return;

        const animations = marquee.getAnimations();
        animation = animations[0];

        if (!animation) return;

        const card = group1.querySelector(".trace-gallery-card");
        if (!card) return;

        const cardWidth = card.getBoundingClientRect().width + 28;
        const groupWidth = group1.getBoundingClientRect().width;

        if (!groupWidth) return;

        const duration = animation.effect.getTiming().duration;
        const currentTime = Number(animation.currentTime) || 0;

        const movement = (cardWidth / groupWidth) * duration;

        animation.currentTime = Math.max(
            0,
            currentTime + direction * movement
        );
    }

    if (prevButton) {
        prevButton.addEventListener("click", () => moveGallery(-1));
    }

    if (nextButton) {
        nextButton.addEventListener("click", () => moveGallery(1));
    }

    buildGallery("all");
});

const contactModal = document.getElementById("contactModal");
const openContactForm = document.getElementById("openContactForm");
const closeContactForm = document.getElementById("closeContactForm");

if (contactModal && openContactForm && closeContactForm) {
    openContactForm.addEventListener("click", () => {
        contactModal.classList.add("active");
        contactModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    });

    function closeModal() {
        contactModal.classList.remove("active");
        contactModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    closeContactForm.addEventListener("click", closeModal);

    contactModal.addEventListener("click", (event) => {
        if (event.target === contactModal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" &&
            contactModal.classList.contains("active")) {
            closeModal();
        }
    });
}
// ==========================================
// MAGICAL GLASS CUSTOM CURSOR
// ==========================================

if (window.matchMedia("(pointer: fine)").matches) {
    const cursor = document.createElement("div");
    cursor.className = "custom-cursor";
    document.body.appendChild(cursor);

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function moveCursor() {
        cursorX += (mouseX - cursorX) * 0.5;
        cursorY += (mouseY - cursorY) * 0.5;

        cursor.style.left = cursorX + "px";
        cursor.style.top = cursorY + "px";

        requestAnimationFrame(moveCursor);
    }

    moveCursor();
}
// PORTFOLIO BACKGROUND MUSIC

document.addEventListener("DOMContentLoaded", function () {

    const music = document.getElementById("portfolioMusic");
    const waveform = document.getElementById("musicWaveform");
    const hint = document.getElementById("musicHint");

    if (!music || !waveform || !hint) return;

    music.loop = true;
    music.volume = 0.35;

    async function toggleMusic() {

        if (music.paused) {
            try {
                await music.play();

                hint.textContent = "♫ MUSIC ON — TAP TO PAUSE";
                waveform.setAttribute("aria-label", "Pause sitar music");
                waveform.classList.add("music-playing");
                waveform.classList.remove("music-playing");

            } catch (error) {
                console.error("Music playback failed:", error);
                hint.textContent = "UNABLE TO PLAY MUSIC";
            }

        } else {
            music.pause();

            hint.textContent = "♪ TAP TO ENABLE SOUND";
            waveform.setAttribute("aria-label", "Play sitar music");
            waveform.classList.remove("music-playing");
        }
    }

    waveform.addEventListener("click", toggleMusic);
    hint.addEventListener("click", toggleMusic);

    waveform.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            toggleMusic();
        }
    });

});