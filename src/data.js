// All site content lives here. Links still in [BRACKETS] are placeholders and stay hidden until filled.

export const LINKS = [
  { label: '▶ GITHUB', href: 'https://github.com/mariajbp' },
  { label: '▶ LINKEDIN', href: 'https://linkedin.com/in/mariajbpires' },
  { label: '▶ EMAIL', href: 'mailto:[YOUR EMAIL]' },
  { label: '⏏ CV.PDF', href: '[YOUR CV LINK]' },
]

export const LINKEDIN = LINKS[1].href

export const NAV = [
  ['about', 'About'],
  ['work', 'Work'],
  ['process', 'Process'],
  ['stack', 'Stack'],
  ['sidequest', 'Side quest'],
  ['contact', 'Contact'],
]

export const isLive = (href) => !href.includes('[')

export const LANGUAGES = [
  { code: 'PT', name: 'Portuguese', level: 'NAT', label: 'native', pct: 100 },
  { code: 'EN', name: 'English', level: 'C2', label: 'C2', pct: 95 },
  { code: 'FR', name: 'French', level: 'B1', label: 'B1', pct: 50 },
  { code: 'DE', name: 'German', level: 'A1', label: 'A1', pct: 15 },
]

export const CAREER = [
  { when: '2017—2022', what: 'BSc + MSc Software Engineering · Univ. do Minho' },
  { when: '2021—2022', what: 'VP of CeSIUM · ran SEI 2022 · co-led a team of 26 · represented 1,200 students' },
  { when: '2022—2025', what: 'Robert Bosch, Braga · software engineer doing DS / ML' },
  { when: '2026', what: 'Backpacking side quest ▶▶ move to Switzerland' },
  { when: 'NOW ▶', what: 'LLM agents & RAG · next ML role' },
]

export const SIDE_A = [
  { tape: '01', tag: 'FORECASTING', icon: 'forecast', title: 'Overstock & stockout', stack: 'LIGHTGBM · TIME SERIES · HIVE',
    body: 'Time-series forecasting with LightGBM to flag overstock and stockout risk, fed by SAP data pulled through Redshift into Hive.' },
  { tape: '02', tag: 'RANKING', icon: 'rank', title: 'Supplier ranking', stack: 'RANKING · A/B TESTING · NLP FEATURES',
    body: 'A ranking model for suppliers, validated with a live A/B test: rolled out to a subset of suppliers and regions and compared with the previous approach.' },
  { tape: '03', tag: 'CLUSTERING', icon: 'cluster', title: 'Supplier clustering', stack: 'NLP · CLUSTERING · SCIKIT-LEARN',
    body: 'A clustering algorithm grouping suppliers, built on NLP feature engineering — the same NLP layer I used across all my models.' },
  { tape: '04', tag: 'VISION', icon: 'detect', title: 'Object detection', stack: 'YOLO · CUDA · OPENCV · OCR',
    body: 'YOLOv7 / YOLOv8 detectors trained with distributed multi-GPU CUDA, alongside OpenCV and OCR work.' },
  { tape: '05', tag: 'DATA + MLOPS', icon: 'pipe', title: 'Pipelines & dashboards', stack: 'AIRFLOW · REDSHIFT · POWER BI · TABLEAU',
    body: 'SAP → Redshift → Hive ingestion, Airflow orchestration, on-prem model deployment, and Power BI / Tableau dashboards on top.' },
]

export const SIDE_B = [
  { tape: '06', tag: '2026 · REC', icon: 'hike', title: 'Hiking Planner', stack: 'PYDANTIC-AI · FASTAPI · DOCKER', url: '[HIKING PLANNER URL]',
    body: 'LLM agent that plans a hike from one sentence, with tools for weather, Swiss public transport and trails. Traced with Langfuse, monitored with Sentry.' },
  { tape: '07', tag: '2026', icon: 'yarn', title: 'Crochet Pattern Assistant', stack: 'QDRANT · VLLM · EVALS', url: '[CROCHET ASSISTANT URL]',
    body: 'RAG assistant that explains crochet notation, on open-source LLMs served with Ollama / vLLM, measured against an evaluation set in Langfuse.' },
  { tape: '08', tag: '2026 · REC', icon: 'chat', title: 'Logistics RAG chatbot', stack: 'OPENAI · PINECONE · FULL-STACK', url: '[LOGISTICS CHATBOT URL]',
    body: 'Full-stack RAG chatbot for logistics planners, using the OpenAI API with Pinecone as the vector store.' },
  { tape: '09', tag: 'UNIVERSITY', icon: 'plus', title: 'Symptom recommender', stack: 'PYTHON · RECSYS', url: '[RECOMMENDER URL]',
    body: 'A Python recommendation system that suggests likely diagnoses from symptoms, to help get to a diagnosis faster.' },
]

export const PROCESS = [
  { title: '01 Frame it with the business', sym: '▶', pct: 25,
    body: 'User stories, a clear metric and a baseline before any model. Jira, Confluence, two-week sprints.' },
  { title: '02 Build the data, then the model', sym: '▶▶', pct: 50,
    body: 'Reliable pipelines first (Airflow, Spark, Hive), features that carry domain knowledge, tested code throughout.' },
  { title: '03 Prove it works', sym: '▶▶▶', pct: 75,
    body: 'Offline metrics, eval sets for LLM systems, and live A/B tests against the current approach.' },
  { title: '04 Ship & observe', sym: '■', pct: 100,
    body: 'Docker, CI/CD, tracing and error monitoring — and dashboards so the people using it can see what it does.' },
]

// First tool in each row is highlighted
export const TOOLS = [
  ['CODE', 'PYTHON', 'SQL', 'R', 'JAVA', 'C++', 'TYPESCRIPT', 'SHELL'],
  ['ML', 'PYTORCH', 'TENSORFLOW', 'SCIKIT-LEARN', 'LIGHTGBM', 'YOLO', 'OPENCV', 'OCR', 'CUDA'],
  ['LLM', 'PYDANTIC-AI', 'RAG', 'QDRANT', 'PINECONE', 'OLLAMA', 'VLLM', 'LANGFUSE'],
  ['DATA', 'SPARK', 'PYSPARK', 'HADOOP', 'HIVE', 'REDSHIFT', 'AIRFLOW', 'PANDAS', 'NUMPY'],
  ['SHIP', 'DOCKER', 'CI/CD', 'GITLAB CI', 'PYTEST', 'SENTRY', 'LINUX', 'GIT'],
  ['APPS', 'FASTAPI', 'FLASK', 'NODE.JS', 'REACT', 'MYSQL', 'OAUTH2'],
  ['INSIGHT', 'A/B TESTING', 'POWER BI', 'TABLEAU'],
]

export const STOPS = [
  ['STOP 01', '[COUNTRY / CITY]', '[MONTH]'],
  ['STOP 02', '[COUNTRY / CITY]', '[MONTH]'],
  ['STOP 03', '[COUNTRY / CITY]', '[MONTH]'],
  ['STOP 04', 'Rishikesh, India — 200h YTT', '[MONTH]'],
  ['END', 'Switzerland', '2026'],
]

// Halftone pixel icons — '.' empty, 1/2/3 = small/medium/large dot
export const ICONS = {
  forecast: ['..............', '...........33.', '..........3...', '.......3.3....', '......3.3.....', '..3..3........', '.3.33.........', '3.............', '22222222222222', '.1.1.1.1.1.1.1'],
  rank: ['..............', '.3............', '.3.3..........', '.3.3.3........', '.3.3.3.3......', '.3.3.3.3.2....', '.3.3.3.3.2.2..', '.3.3.3.3.2.2.1', '.3.3.3.3.2.2.1', '11111111111111'],
  cluster: ['.33...........', '3332......1...', '.33.....1.11..', '.......1111...', '..........1...', '...2..........', '..222.....33..', '.22222...3333.', '..222.....33..', '..............'],
  detect: ['3333333.......', '3.....3.......', '3.222.3.......', '3.222.3.......', '3333333.......', '.......3333333', '.......3.....3', '.......3.111.3', '.......3.111.3', '.......3333333'],
  pipe: ['333....333....', '3.3333.3.3333.', '333..3.333..3.', '.....3......3.', '...333.....333', '...3.3.....3.3', '...333.....333', '..............', '22222222222222', '..............'],
  hike: ['..............', '.........1....', '........232...', '.......33333..', '...2..3333333.', '..333333333333', '.3333333333333', '33333333333333', '22222222222222', '11111111111111'],
  yarn: ['....223322....', '..2333333332..', '.233122133332.', '.331223312333.', '3312233122333.', '3122331223331.', '.223312233122.', '.233122331232.', '..2331223312..', '....223322...3'],
  chat: ['.333333333333.', '3............3', '3.2.2222.2...3', '3............3', '3.222.2222.2.3', '3............3', '.333333333333.', '...33.........', '..3...........', '..............'],
  plus: ['.....3333.....', '.....3333.....', '.....3333.....', '.333333333333.', '.333333333333.', '.333333333333.', '.....3333.....', '.....3333.....', '.....3333.....', '..............'],
}
