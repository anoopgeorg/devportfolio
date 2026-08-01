export const siteConfig = {
	name: "Anoop George",
	title: "Lead AI Engineer",
	description: "Portfolio website of Anoop George",
	accentColor: "#069494",
	social: {
		email: "anoopgeorge1126@gmail.com",
		linkedin: "https://linkedin.com/in/anoop-george1126",
		github: "https://github.com/anoopgeorg",
	},
	aboutMe: "I am a Lead AI Engineer with a deep-rooted obsession for building agentic, production-grade systems. While I spend my days architecting RAG pipelines and agentic workflows that solve immediate enterprise challenges, my true north is the frontier of AI research. I’m a perpetual tinkerer driven by the quest to move beyond pattern matching toward true machine reasoning and reliable and transparent intelligence",
	skills: ["Python", "Advanced RAG", "Agentic AI", "Deep Learning", "Machine Learning", "Azure", "Docker"],
	projects: [
		{
			name: "Adaptive & Corrective RAG (CRAG)",
			description:
				"Engineered a local agentic RAG system using Llama3 and LangGraph. Features autonomous self-correction and adaptive routing between local ChromaDB vector stores and Tavily web search to eliminate hallucinations.",
			link: "https://github.com/anoopgeorg/llama3RAG",
			skills: ["LangGraph", "Llama 3", "Ollama", "ChromaDB", "Agentic Workflows"],
		},
		{
			name: "Chess Vision OTB",
			description:
				"Advanced computer vision pipeline for real-time over-the-board chess state detection. Combines traditional OpenCV contour analysis with a fine-tuned YOLOv8 model for high-accuracy piece recognition.",
			link: "https://github.com/anoopgeorg/otb-chess-vision",
			skills: ["YOLOv8", "OpenCV", "PyTorch", "Object Detection", "Computer Vision"],
		},
		{
			name: "LLM Text Detection System",
			description:
				"Research-oriented NLP project identifying synthetic vs. human text. Implemented a custom 1D-CNN architecture with a full MLOps pipeline including experiment tracking and automated CI/CD deployment.",
			link: "https://github.com/anoopgeorg/llm-text-detection",
			skills: ["1D-CNN", "MLflow", "DVC", "AWS Elastic Beanstalk", "NLP"],
		},
		{
			name: "Semantic Router",
			description:
				"Lightweight embedding-based routing system that classifies and directs user queries to specialized agents or knowledge bases using similarity matching instead of expensive LLM calls, with confidence thresholding and LLM fallback for low-confidence cases.",
			link: "https://github.com/anoopgeorg/semantic-router",
			skills: ["Python", "FastAPI", "Sentence Transformers", "FAISS", "Semantic Routing"],
			inProgress: true,
		},
		{
			name: "LLM Inference Suite",
			description:
				"Benchmarking suite for evaluating quantization strategies on 7B-parameter LLMs, comparing throughput, latency, memory usage, and output quality (via HellaSwag) across FP16, GPTQ INT4, and GGUF Q4_K_M on consumer and cloud GPUs.",
			link: "https://github.com/anoopgeorg/llm-inference-suite",
			skills: ["Python", "Model Quantization", "GPTQ", "GGUF", "LLM Benchmarking"],
			inProgress: true,
		},
	],
	experience: [
		{
			company: "Ascendion",
			title: "Lead AI Engineer",
			dateRange: "Jun 2024 - Present",
			bullets: [
				"Architected a modular agentic platform for healthcare data featuring dynamic model switching and automated clinical workflows",
				"Engineered an Advanced RAG Ingestion Pipeline achieving 96% context recall for 1M+ pages of scanned medical documents weekly",
				"Developed 'AI-as-a-Judge' framework reducing clinical metric processing time from 8 hours to under 15 minutes",
				"Delivered an intelligent digitization platform that reduced file processing time by 95%, saving 10 FTE-equivalent hours",
				"Built a rule-based de-identification tool securing PHI/PII data and slashing processing cycles from days to under 10 minutes",
			],
		},
		{
			company: "IBM India Pvt. Ltd.",
			title: "AMS Team Lead",
			dateRange: "Jan 2022 - Apr 2023",
			bullets: [
				"Led an AMS ABAP team to a 70% weekly issue closure rate while overseeing ticket triage, code reviews, and releases",
				"Redesigned data interfaces for OpenText OCR modules to account for data drift and evolving business logic",
				"Orchestrated weekly releases and sanity checks to ensure production stability for global design implementations",
				"Collaborated with cross-functional teams to build a reusable codebase, significantly minimizing regional localization efforts",
			],
		},
		{
			company: "Deloitte USI Pvt. Ltd.",
			title: "Business Technology Analyst",
			dateRange: "Aug 2019 - Jan 2022",
			bullets: [
				"Prototyped predictive ML solutions using Random Forest and XGBoost to improve inventory accuracy and risk mitigation",
				"Spearheaded global invoicing modernization, achieving an 80% code reusability rate across NA, LATAM, and EMEA regions",
				"Developed high-fiscal impact business objects for Financial Supply Chain Management and Vendor Invoicing",
				"Established a 'Knowledge Bank' and mentored associate analysts, drastically reducing onboarding time for new hires",
			],
		},
		{
			company: "Deloitte USI Pvt. Ltd.",
			title: "Associate Analyst",
			dateRange: "Aug 2017 - Jul 2019",
			bullets: [
				"Developed custom ABAP reports and Data Dictionary objects across SD, MM, and FI modules to meet business requirements",
				"Authored comprehensive technical specifications and project standard documentation for core custom developments",
				"Enhanced dialog programs and system reports to optimize internal business workflows",
			],
		},
	],
	education: [
		{
			school: "Jain Deemed to be University",
			degree: "Master of Computer Applications in Artificial Intelligence",
			dateRange: "Pursuing",
			achievements: [
				"Specializing in advanced AI architectures and machine learning models",
				"Focusing on the intersection of cloud computing and intelligent systems",
			],
		},
		{
			school: "Microsoft",
			degree: "Azure AI Engineer Associate",
			dateRange: "2024",
			achievements: [
				"Certified in designing and implementing Microsoft AI solutions",
				"Validated expertise in Azure Cognitive Services, Machine Learning, and Knowledge Mining",
			],
		},
		{
			school: "Purdue University Online",
			degree: "Post Graduate Program in Data Science",
			dateRange: "2023",
			achievements: [
				"Advanced coursework in predictive modeling and statistical analysis",
				"Applied data science methodologies to real-world business datasets",
			],
		},
		{
			school: "Loyola Academy Degree College",
			degree: "Bachelor of Science in Computer Systems and Engineering",
			dateRange: "2017",
			achievements: [
				"Foundation in systems architecture and software engineering principles",
				"Graduated with core competencies in computer science and engineering logic",
			],
		},
	],
};
