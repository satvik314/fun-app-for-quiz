export interface Question {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Topic {
  id: string;
  name: string;
  emoji: string;
  description: string;
  color: string;
  questions: Question[];
}

export const topics: Topic[] = [
  {
    id: "investing",
    name: "Investing",
    emoji: "📈",
    description: "Learn about stocks, bonds, and building wealth",
    color: "from-green-400 to-emerald-600",
    questions: [
      {
        question: "What does P/E ratio stand for?",
        options: [
          "Price-to-Earnings ratio",
          "Profit-to-Equity ratio",
          "Price-to-Equity ratio",
          "Profit-to-Earnings ratio",
        ],
        correctIndex: 0,
        explanation:
          "The P/E ratio measures a company's current share price relative to its per-share earnings, helping investors assess if a stock is overvalued or undervalued.",
      },
      {
        question: "What is dollar-cost averaging?",
        options: [
          "Buying stocks only when prices drop",
          "Investing a fixed amount at regular intervals regardless of price",
          "Converting foreign currency before investing",
          "Averaging the cost of multiple stock purchases",
        ],
        correctIndex: 1,
        explanation:
          "Dollar-cost averaging reduces the impact of volatility by spreading purchases over time, so you buy more shares when prices are low and fewer when prices are high.",
      },
      {
        question: "Which asset class has historically provided the highest long-term returns?",
        options: ["Government bonds", "Real estate", "Stocks", "Gold"],
        correctIndex: 2,
        explanation:
          "Historically, stocks have returned about 10% annually over the long term, outperforming bonds, real estate, and gold, though with higher volatility.",
      },
      {
        question: "What is an ETF?",
        options: [
          "Electronic Transfer Fund",
          "Exchange-Traded Fund",
          "Equity Trust Fund",
          "Estimated Tax Filing",
        ],
        correctIndex: 1,
        explanation:
          "An Exchange-Traded Fund is a basket of securities that trades on an exchange like a stock, offering diversification with lower fees than most mutual funds.",
      },
      {
        question: "What does diversification help reduce?",
        options: [
          "All investment risk",
          "Systematic risk",
          "Unsystematic risk",
          "Inflation risk",
        ],
        correctIndex: 2,
        explanation:
          "Diversification reduces unsystematic (company-specific) risk by spreading investments across different assets. It cannot eliminate systematic (market-wide) risk.",
      },
    ],
  },
  {
    id: "psychology",
    name: "Psychology",
    emoji: "🧠",
    description: "Explore the science of mind and behavior",
    color: "from-purple-400 to-violet-600",
    questions: [
      {
        question: "What is cognitive dissonance?",
        options: [
          "A memory disorder",
          "Mental discomfort from holding contradictory beliefs",
          "The inability to make decisions",
          "A type of learning disability",
        ],
        correctIndex: 1,
        explanation:
          "Cognitive dissonance, proposed by Leon Festinger, is the mental stress experienced when holding two contradictory beliefs, leading people to change attitudes to reduce discomfort.",
      },
      {
        question: "Who is known as the father of psychoanalysis?",
        options: [
          "Carl Jung",
          "B.F. Skinner",
          "Sigmund Freud",
          "William James",
        ],
        correctIndex: 2,
        explanation:
          "Sigmund Freud developed psychoanalysis in the late 19th century, introducing concepts like the unconscious mind, defense mechanisms, and dream interpretation.",
      },
      {
        question: "What does Maslow's hierarchy place at the top?",
        options: [
          "Safety needs",
          "Love and belonging",
          "Self-actualization",
          "Esteem needs",
        ],
        correctIndex: 2,
        explanation:
          "Maslow's hierarchy of needs places self-actualization — achieving one's full potential — at the top, above physiological, safety, belonging, and esteem needs.",
      },
      {
        question: "The Dunning-Kruger effect describes people who:",
        options: [
          "Overestimate their abilities when they have low competence",
          "Become more confident as they gain expertise",
          "Lose motivation after achieving success",
          "Perform better under pressure",
        ],
        correctIndex: 0,
        explanation:
          "The Dunning-Kruger effect is a cognitive bias where people with limited knowledge overestimate their competence, while experts tend to underestimate theirs.",
      },
      {
        question: "What is confirmation bias?",
        options: [
          "Seeking approval from authority figures",
          "Favoring information that confirms existing beliefs",
          "Tendency to agree with the majority",
          "Bias toward confirming hypotheses in experiments",
        ],
        correctIndex: 1,
        explanation:
          "Confirmation bias is the tendency to search for, interpret, and remember information that confirms one's preexisting beliefs while ignoring contradictory evidence.",
      },
    ],
  },
  {
    id: "philosophy",
    name: "Philosophy",
    emoji: "🏛️",
    description: "Ponder life's biggest questions and ideas",
    color: "from-amber-400 to-orange-600",
    questions: [
      {
        question: "What is Plato's Allegory of the Cave about?",
        options: [
          "The importance of shelter",
          "The difference between appearance and reality",
          "The history of mining",
          "How societies form governments",
        ],
        correctIndex: 1,
        explanation:
          "Plato's allegory illustrates how people can be trapped by limited perceptions (shadows on a wall), and philosophy helps us see the true nature of reality.",
      },
      {
        question: "'I think, therefore I am' was stated by:",
        options: ["Aristotle", "Immanuel Kant", "René Descartes", "John Locke"],
        correctIndex: 2,
        explanation:
          "René Descartes used this statement (Cogito ergo sum) as a foundational certainty — even if everything else is doubted, the act of thinking proves one's existence.",
      },
      {
        question: "What is the trolley problem primarily about?",
        options: [
          "Transportation ethics",
          "Utilitarian vs. deontological moral reasoning",
          "Economic decision-making",
          "Traffic engineering",
        ],
        correctIndex: 1,
        explanation:
          "The trolley problem is a thought experiment exploring whether it's moral to sacrifice one person to save five, highlighting the tension between utilitarian and deontological ethics.",
      },
      {
        question: "Existentialism focuses on:",
        options: [
          "The structure of language",
          "Individual freedom and authentic existence",
          "Mathematical logic",
          "The scientific method",
        ],
        correctIndex: 1,
        explanation:
          "Existentialism emphasizes individual existence, freedom, and choice, arguing that people define their own meaning in a world that lacks inherent purpose.",
      },
      {
        question: "Who wrote 'The Republic'?",
        options: ["Socrates", "Plato", "Aristotle", "Epicurus"],
        correctIndex: 1,
        explanation:
          "Plato wrote The Republic around 375 BC, exploring justice, the ideal state, and the philosopher-king, featuring dialogues with his teacher Socrates.",
      },
    ],
  },
  {
    id: "astronomy",
    name: "Astronomy",
    emoji: "🌌",
    description: "Discover the wonders of the universe",
    color: "from-indigo-400 to-blue-600",
    questions: [
      {
        question: "What is a light-year a measure of?",
        options: ["Time", "Brightness", "Distance", "Speed"],
        correctIndex: 2,
        explanation:
          "A light-year is the distance light travels in one year — about 9.46 trillion kilometers. It's used because astronomical distances are too vast for normal units.",
      },
      {
        question: "What type of galaxy is the Milky Way?",
        options: ["Elliptical", "Irregular", "Spiral", "Lenticular"],
        correctIndex: 2,
        explanation:
          "The Milky Way is a barred spiral galaxy with a central bar-shaped structure and spiral arms extending outward, containing 100-400 billion stars.",
      },
      {
        question: "What causes a solar eclipse?",
        options: [
          "Earth passing between the Sun and Moon",
          "The Moon passing between the Sun and Earth",
          "The Sun moving behind Earth",
          "Planets aligning with the Sun",
        ],
        correctIndex: 1,
        explanation:
          "A solar eclipse occurs when the Moon passes between Earth and the Sun, casting a shadow on Earth and temporarily blocking sunlight.",
      },
      {
        question: "What is a neutron star?",
        options: [
          "A star made entirely of neutrons",
          "The collapsed core of a massive star after supernova",
          "A star that emits no light",
          "A hypothetical star in another dimension",
        ],
        correctIndex: 1,
        explanation:
          "A neutron star is the incredibly dense remnant left after a massive star explodes as a supernova. A teaspoon of neutron star material would weigh about 6 billion tons.",
      },
      {
        question: "How old is the universe approximately?",
        options: [
          "4.5 billion years",
          "10 billion years",
          "13.8 billion years",
          "20 billion years",
        ],
        correctIndex: 2,
        explanation:
          "The universe is approximately 13.8 billion years old, determined through observations of cosmic microwave background radiation and the expansion rate of the universe.",
      },
    ],
  },
  {
    id: "economics",
    name: "Economics",
    emoji: "💰",
    description: "Understand how economies and markets work",
    color: "from-yellow-400 to-amber-600",
    questions: [
      {
        question: "What is inflation?",
        options: [
          "An increase in the stock market",
          "A general increase in prices and fall in purchasing power",
          "Growth in a country's GDP",
          "An increase in government spending",
        ],
        correctIndex: 1,
        explanation:
          "Inflation is the rate at which the general level of prices for goods and services rises, eroding purchasing power over time.",
      },
      {
        question: "What does GDP stand for?",
        options: [
          "Gross Domestic Product",
          "General Domestic Pricing",
          "Government Debt Percentage",
          "Growth Development Plan",
        ],
        correctIndex: 0,
        explanation:
          "GDP measures the total value of all goods and services produced within a country's borders in a specific period, serving as a key indicator of economic health.",
      },
      {
        question: "The law of supply and demand states that when demand increases and supply stays the same:",
        options: [
          "Prices decrease",
          "Prices increase",
          "Prices remain the same",
          "Supply automatically increases",
        ],
        correctIndex: 1,
        explanation:
          "When demand exceeds supply, competition among buyers drives prices up. This fundamental economic principle governs most market transactions.",
      },
      {
        question: "What is a recession?",
        options: [
          "A single quarter of negative GDP growth",
          "Two consecutive quarters of negative GDP growth",
          "Any period of high unemployment",
          "A stock market crash",
        ],
        correctIndex: 1,
        explanation:
          "A recession is commonly defined as two consecutive quarters of declining GDP, typically accompanied by rising unemployment and reduced consumer spending.",
      },
      {
        question: "What is the opportunity cost of a decision?",
        options: [
          "The total financial cost",
          "The value of the next best alternative given up",
          "The hidden fees and charges",
          "The cost of changing your mind",
        ],
        correctIndex: 1,
        explanation:
          "Opportunity cost represents what you sacrifice when choosing one option over another — it's the value of the best alternative you didn't choose.",
      },
    ],
  },
  {
    id: "nutrition",
    name: "Nutrition & Health",
    emoji: "🥗",
    description: "Learn about food, diet, and healthy living",
    color: "from-lime-400 to-green-600",
    questions: [
      {
        question: "Which macronutrient provides the most calories per gram?",
        options: ["Carbohydrates", "Protein", "Fat", "Fiber"],
        correctIndex: 2,
        explanation:
          "Fat provides 9 calories per gram, while carbohydrates and protein each provide about 4 calories per gram. This is why high-fat foods are calorie-dense.",
      },
      {
        question: "What vitamin does your body produce when exposed to sunlight?",
        options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"],
        correctIndex: 3,
        explanation:
          "Your skin produces Vitamin D when exposed to UVB sunlight. It's essential for bone health, immune function, and mood regulation.",
      },
      {
        question: "What is the recommended daily water intake for an average adult?",
        options: [
          "About 1 liter",
          "About 2-3 liters",
          "About 5 liters",
          "About 0.5 liters",
        ],
        correctIndex: 1,
        explanation:
          "Health authorities generally recommend about 2-3 liters (8-12 cups) of water per day, though needs vary based on activity level, climate, and body size.",
      },
      {
        question: "Which of these is a complete protein source?",
        options: ["Rice", "Beans", "Quinoa", "Corn"],
        correctIndex: 2,
        explanation:
          "Quinoa contains all nine essential amino acids, making it one of the few plant-based complete proteins. Most plant foods lack one or more essential amino acids.",
      },
      {
        question: "What does BMI stand for?",
        options: [
          "Body Mass Index",
          "Basal Metabolic Indicator",
          "Biological Measurement Index",
          "Body Metabolism Intake",
        ],
        correctIndex: 0,
        explanation:
          "Body Mass Index is calculated from weight and height (kg/m²). While widely used as a screening tool, it doesn't directly measure body fat or overall health.",
      },
    ],
  },
  {
    id: "history",
    name: "World History",
    emoji: "📜",
    description: "Journey through pivotal moments in human history",
    color: "from-red-400 to-rose-600",
    questions: [
      {
        question: "In what year did World War II end?",
        options: ["1943", "1944", "1945", "1946"],
        correctIndex: 2,
        explanation:
          "World War II ended in 1945 with Germany's surrender in May and Japan's surrender in September following the atomic bombings of Hiroshima and Nagasaki.",
      },
      {
        question: "Which civilization built the pyramids at Giza?",
        options: ["Roman", "Greek", "Ancient Egyptian", "Mesopotamian"],
        correctIndex: 2,
        explanation:
          "The Ancient Egyptians built the Great Pyramids of Giza around 2580-2560 BC as tombs for pharaohs, with the Great Pyramid being one of the Seven Wonders of the Ancient World.",
      },
      {
        question: "The Renaissance began in which country?",
        options: ["France", "England", "Italy", "Spain"],
        correctIndex: 2,
        explanation:
          "The Renaissance began in Italy in the 14th century, particularly in Florence, driven by wealth from trade, rediscovery of classical texts, and patronage of the arts.",
      },
      {
        question: "Who was the first person to circumnavigate the globe?",
        options: [
          "Christopher Columbus",
          "Ferdinand Magellan's expedition",
          "Vasco da Gama",
          "Marco Polo",
        ],
        correctIndex: 1,
        explanation:
          "Ferdinand Magellan's expedition (1519-1522) was the first to circumnavigate the globe, though Magellan himself died in the Philippines. Juan Sebastián Elcano completed the journey.",
      },
      {
        question: "The Industrial Revolution started in which country?",
        options: ["United States", "Germany", "France", "Great Britain"],
        correctIndex: 3,
        explanation:
          "The Industrial Revolution began in Great Britain in the late 18th century, driven by innovations in textile manufacturing, steam power, and iron production.",
      },
    ],
  },
  {
    id: "science",
    name: "General Science",
    emoji: "🔬",
    description: "Test your knowledge of scientific discoveries",
    color: "from-cyan-400 to-teal-600",
    questions: [
      {
        question: "What is the powerhouse of the cell?",
        options: [
          "Nucleus",
          "Mitochondria",
          "Ribosome",
          "Endoplasmic reticulum",
        ],
        correctIndex: 1,
        explanation:
          "Mitochondria generate most of the cell's ATP (energy currency) through cellular respiration, earning them the nickname 'powerhouse of the cell.'",
      },
      {
        question: "What is the speed of light approximately?",
        options: [
          "300,000 km/s",
          "150,000 km/s",
          "500,000 km/s",
          "100,000 km/s",
        ],
        correctIndex: 0,
        explanation:
          "Light travels at approximately 299,792 km/s (about 300,000 km/s) in a vacuum. This is the fastest speed possible according to Einstein's theory of relativity.",
      },
      {
        question: "What does DNA stand for?",
        options: [
          "Deoxyribonucleic Acid",
          "Dinitrogen Acid",
          "Dynamic Nuclear Arrangement",
          "Dual Nucleotide Assembly",
        ],
        correctIndex: 0,
        explanation:
          "DNA (Deoxyribonucleic Acid) is the molecule that carries genetic instructions for development, functioning, and reproduction of all known living organisms.",
      },
      {
        question: "Which element makes up most of the Earth's atmosphere?",
        options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
        correctIndex: 2,
        explanation:
          "Nitrogen makes up about 78% of Earth's atmosphere, followed by oxygen at about 21%. This balance is crucial for supporting life on Earth.",
      },
      {
        question: "What is the chemical formula for water?",
        options: ["H2O", "CO2", "NaCl", "O2"],
        correctIndex: 0,
        explanation:
          "Water (H2O) consists of two hydrogen atoms bonded to one oxygen atom. It's essential for all known forms of life and covers about 71% of Earth's surface.",
      },
    ],
  },
  {
    id: "critical-thinking",
    name: "Critical Thinking",
    emoji: "💡",
    description: "Sharpen your reasoning and logic skills",
    color: "from-pink-400 to-fuchsia-600",
    questions: [
      {
        question: "Which logical fallacy appeals to popularity as proof of truth?",
        options: [
          "Straw man",
          "Ad hominem",
          "Bandwagon fallacy",
          "Red herring",
        ],
        correctIndex: 2,
        explanation:
          "The bandwagon fallacy (argumentum ad populum) assumes something is true or good simply because many people believe it or do it.",
      },
      {
        question: "What is a 'straw man' argument?",
        options: [
          "An argument based on fear",
          "Misrepresenting someone's argument to make it easier to attack",
          "An argument that goes in circles",
          "Attacking the person instead of the argument",
        ],
        correctIndex: 1,
        explanation:
          "A straw man fallacy involves distorting or exaggerating an opponent's argument to make it easier to refute, rather than addressing the actual argument.",
      },
      {
        question: "What is the difference between correlation and causation?",
        options: [
          "They mean the same thing",
          "Correlation implies a direct cause; causation does not",
          "Correlation shows a relationship; causation proves one thing causes another",
          "Causation is weaker than correlation",
        ],
        correctIndex: 2,
        explanation:
          "Correlation means two things occur together, but causation means one actually causes the other. Ice cream sales and drowning correlate (summer heat), but one doesn't cause the other.",
      },
      {
        question: "What is Occam's Razor?",
        options: [
          "A surgical instrument",
          "The simplest explanation is usually the best",
          "Always question authority",
          "Evidence must be physical",
        ],
        correctIndex: 1,
        explanation:
          "Occam's Razor is a problem-solving principle stating that among competing hypotheses, the one with the fewest assumptions should be preferred.",
      },
      {
        question: "What is an ad hominem fallacy?",
        options: [
          "Attacking the person making the argument instead of the argument itself",
          "Making an argument based on emotion",
          "Using complex language to confuse",
          "Arguing in a circle",
        ],
        correctIndex: 0,
        explanation:
          "An ad hominem fallacy attacks the character or traits of the person making an argument rather than engaging with the substance of their argument.",
      },
    ],
  },
  {
    id: "technology",
    name: "Technology",
    emoji: "💻",
    description: "Stay updated on tech concepts and innovations",
    color: "from-slate-400 to-zinc-600",
    questions: [
      {
        question: "What does AI stand for?",
        options: [
          "Automated Intelligence",
          "Artificial Intelligence",
          "Advanced Integration",
          "Algorithmic Interface",
        ],
        correctIndex: 1,
        explanation:
          "Artificial Intelligence refers to computer systems designed to perform tasks that typically require human intelligence, such as learning, reasoning, and problem-solving.",
      },
      {
        question: "What is blockchain technology primarily known for?",
        options: [
          "Social media",
          "Decentralized and secure digital ledger",
          "Cloud computing",
          "Video streaming",
        ],
        correctIndex: 1,
        explanation:
          "Blockchain is a distributed ledger technology that records transactions across many computers so that records cannot be altered retroactively, forming the basis of cryptocurrencies.",
      },
      {
        question: "What does HTTP stand for?",
        options: [
          "HyperText Transfer Protocol",
          "High-Tech Transfer Process",
          "Hyper Terminal Transfer Protocol",
          "Home Tool Transfer Platform",
        ],
        correctIndex: 0,
        explanation:
          "HTTP (HyperText Transfer Protocol) is the foundation of data communication on the World Wide Web, defining how messages are formatted and transmitted between browsers and servers.",
      },
      {
        question: "What is Moore's Law?",
        options: [
          "Internet speed doubles every year",
          "The number of transistors on a chip doubles approximately every two years",
          "Computer prices halve every decade",
          "Software complexity grows linearly",
        ],
        correctIndex: 1,
        explanation:
          "Moore's Law, observed by Intel co-founder Gordon Moore in 1965, predicted that the number of transistors on a microchip would double about every two years, driving exponential computing growth.",
      },
      {
        question: "What is cloud computing?",
        options: [
          "Computing done during cloudy weather",
          "Storing and processing data on remote servers accessed via the internet",
          "A type of weather prediction software",
          "Computing using quantum mechanics",
        ],
        correctIndex: 1,
        explanation:
          "Cloud computing delivers computing services — servers, storage, databases, networking — over the internet, offering faster innovation, flexible resources, and economies of scale.",
      },
    ],
  },
];
