// All site content lives here. Links still in [BRACKETS] are placeholders and stay hidden until filled.

export const LINKS = [
  { label: '▶ GITHUB', href: 'https://github.com/mariajbp' },
  { label: '▶ LINKEDIN', href: 'https://www.linkedin.com/in/mariajbp/' },
  { label: '▶ EMAIL', href: 'mailto:mariajbp00@gmail.com' },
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
  { when: '2017-2022', what: 'BSc + MSc Software Engineering · Univ. do Minho' },
  { when: '2021-2022', what: 'VP of CeSIUM · ran SEI 2022 · co-led a team of 26 · represented 1,200 students' },
  { when: '2022-2025', what: 'Robert Bosch, Braga · ML engineer' },
  { when: '2026', what: 'Backpacking side quest ▶▶ move to Switzerland' },
  { when: 'NOW ▶', what: 'Looking for the next challenge' },
]

export const SIDE_A = [
  { tape: '01', tag: 'FORECASTING', icon: 'forecast', title: 'Inventory trend detection', stack: 'LIGHTGBM · TIME SERIES · CI/CD',
    body: 'Owned the full ML lifecycle: time-series forecasting with LightGBM to model overstock and stockout risk, from data collection and features to evaluation and production deployment through CI/CD.' },
  { tape: '02', tag: 'RANKING', icon: 'rank', title: 'Supplier ranking', stack: 'SCIKIT-LEARN · GRADIENT BOOSTING · A/B TESTING',
    body: 'Gradient boosting and linear regression on features from several data sources, turning business criteria into ranking objectives. Validated with a live A/B test on a subset of suppliers and regions before wider rollout.' },
  { tape: '03', tag: 'PREDICTION', icon: 'delay', title: 'Supplier delay prediction', stack: 'FEATURE ENGINEERING · STATISTICS · TUNING',
    body: 'Statistical and ML methods to predict supplier delays more accurately: time-based and derived features combined across operational tables, plus hyperparameter tuning.' },
  { tape: '04', tag: 'VISION', icon: 'detect', title: 'Pallet label detection', stack: 'YOLOV7 · YOLOV8 · OPENCV',
    body: 'Trained and validated YOLOv7 and YOLOv8 models to detect master labels and stickers on shipping pallets, with OpenCV for data prep, picking the best model on its metrics to automate pallet checks.' },
  { tape: '05', tag: 'BIG DATA', icon: 'pipe', title: 'Data pipelines', stack: 'SPARK · SQL · REDSHIFT',
    body: 'Scalable Spark and SQL pipelines loading large volumes of supply chain data into Amazon Redshift, including schema and data quality decisions, feeding forecasting models and dashboards in production.' },
  { tape: '06', tag: 'BI', icon: 'dash', title: 'Supply chain dashboards', stack: 'PYSPARK · TABLEAU',
    body: 'End-to-end BI reporting: large-scale data prepared with PySpark, then Tableau dashboards that surface logistics bottlenecks for faster, data-driven decisions.' },
]

export const SIDE_B = [
  { tape: '07', tag: '2026 · REC', icon: 'hike', title: 'Hiking Agent', stack: 'PYDANTIC AI · SWISS OPEN DATA · PYTEST', url: 'https://github.com/mariajbp/hiking-agent',
    body: 'LLM agent that turns a plain-language request into a Swiss day-hike plan: trail, train and bus there and back, the weather for the hours on the trail, and a go / caution / no-go verdict. Live data from swisstopo, transport.opendata.ch and Open-Meteo.' },
  { tape: '08', tag: '2026', icon: 'yarn', title: 'Crochet Pattern Assistant', stack: 'QDRANT · OLLAMA · VLLM · LANGFUSE', url: 'https://github.com/mariajbp/crochet-pattern-assistant',
    body: 'RAG assistant that explains crochet notation on self-hosted open-weight LLMs. Benchmarked 28 retrieval setups; hybrid retrieval lifted MRR@10 from 0.685 to 0.842 and hit@5 to 98%. Traced in Langfuse.' },
  { tape: '09', tag: '2026', icon: 'count', title: 'Knit Row Counter', stack: 'HTML · JAVASCRIPT · LOCALSTORAGE', url: 'https://mariajbp.github.io/knit-row-counter/',
    body: 'A tiny, very pink row counter for knitters who keep losing count. Works in the browser and remembers your count between visits.' },
  { tape: '10', tag: 'UNIVERSITY', icon: 'plus', title: 'Medical exam recommender', stack: 'PYTHON · JUPYTER · RECSYS', url: 'https://github.com/mariajbp/LEI',
    body: 'A recommendation system that suggests which medical exams to run based on a patient\'s symptoms, to support clinical diagnosis.' },
]

export const PROCESS = [
  { title: '01 Frame it with the business', sym: '▶', pct: 25,
    body: 'User stories, a clear metric and a baseline before any model. Jira, Confluence, two-week sprints.' },
  { title: '02 Build the data, then the model', sym: '▶▶', pct: 50,
    body: 'Reliable pipelines first (Spark, Hive), features that carry domain knowledge, tested code throughout.' },
  { title: '03 Prove it works', sym: '▶▶▶', pct: 75,
    body: 'Offline metrics, eval sets for LLM systems, and live A/B tests against the current approach.' },
  { title: '04 Ship & observe', sym: '■', pct: 100,
    body: 'Docker, CI/CD, tracing and error monitoring, and dashboards so the people using it can see what it does.' },
]

// First tool in each row is highlighted
export const TOOLS = [
  ['CODE', 'PYTHON', 'SQL', 'R', 'JAVA', 'C++', 'TYPESCRIPT', 'SHELL'],
  ['ML', 'PYTORCH', 'TENSORFLOW', 'SCIKIT-LEARN', 'LIGHTGBM', 'YOLO', 'OPENCV', 'OCR', 'CUDA'],
  ['LLM', 'PYDANTIC-AI', 'RAG', 'QDRANT', 'OLLAMA', 'VLLM', 'LANGFUSE'],
  ['DATA', 'SPARK', 'PYSPARK', 'HADOOP', 'HIVE', 'REDSHIFT', 'PANDAS', 'NUMPY'],
  ['SHIP', 'DOCKER', 'CI/CD', 'GITLAB CI', 'PYTEST', 'SENTRY', 'LINUX', 'GIT'],
  ['APPS', 'FASTAPI', 'FLASK', 'NODE.JS', 'REACT', 'MYSQL', 'OAUTH2'],
  ['INSIGHT', 'A/B TESTING', 'POWER BI', 'TABLEAU'],
]

// The 2026 trip, one row per country (from mariatheexplorer trips.json)
export const STOPS = [
  ['STOP 01', 'Vietnam · Hanoi to Ho Chi Minh City', 'JAN'],
  ['STOP 02', 'Cambodia · Phnom Penh, Koh Rong, Siem Reap', ''],
  ['STOP 03', 'Thailand · Bangkok, Chiang Mai, Pai, the islands', ''],
  ['STOP 04', 'India · Rishikesh (200h YTT), Varanasi, Agra, Jaipur', ''],
  ['STOP 05', 'Nepal · Kathmandu, 10-day Manaslu trek, Pokhara', ''],
  ['STOP 06', 'Georgia · Tbilisi, Mestia to Ushguli, Kazbegi', ''],
  ['STOP 07', 'Armenia · Yerevan', 'AUG'],
  ['END', 'Switzerland', '2026'],
]

// Halftone pixel icons · '.' empty, 1/2/3 = small/medium/large dot
export const ICONS = {
  forecast: ['..............', '...........33.', '..........3...', '.......3.3....', '......3.3.....', '..3..3........', '.3.33.........', '3.............', '22222222222222', '.1.1.1.1.1.1.1'],
  rank: ['..............', '.3............', '.3.3..........', '.3.3.3........', '.3.3.3.3......', '.3.3.3.3.2....', '.3.3.3.3.2.2..', '.3.3.3.3.2.2.1', '.3.3.3.3.2.2.1', '11111111111111'],
  delay: ['....33333...3.', '...3.....3..3.', '..3...3...3.3.', '..3...3...3.3.', '..3...333.3...', '..3.......3.3.', '...3.....3....', '....33333.....', '..............', '11111111111111'],
  dash: ['33333333333333', '3............3', '3.2.......1..3', '3.22.....1.1.3', '3.222...1....3', '3.2222.1.....3', '3............3', '33333333333333', '......33......', '....333333....'],
  detect: ['3333333.......', '3.....3.......', '3.222.3.......', '3.222.3.......', '3333333.......', '.......3333333', '.......3.....3', '.......3.111.3', '.......3.111.3', '.......3333333'],
  pipe: ['333....333....', '3.3333.3.3333.', '333..3.333..3.', '.....3......3.', '...333.....333', '...3.3.....3.3', '...333.....333', '..............', '22222222222222', '..............'],
  hike: ['..............', '.........1....', '........232...', '.......33333..', '...2..3333333.', '..333333333333', '.3333333333333', '33333333333333', '22222222222222', '11111111111111'],
  yarn: ['....223322....', '..2333333332..', '.233122133332.', '.331223312333.', '3312233122333.', '3122331223331.', '.223312233122.', '.233122331232.', '..2331223312..', '....223322...3'],
  count: ['..............', '.3..3..3..3.3.', '.3..3..3..3...', '.3..3..33.3...', '.3..3.33..3...', '.3..3..3..3...', '.33.3..3..3...', '33..3..3..3...', '22222222222222', '.1.1.1.1.1.1.1'],
  plus: ['.....3333.....', '.....3333.....', '.....3333.....', '.333333333333.', '.333333333333.', '.333333333333.', '.....3333.....', '.....3333.....', '.....3333.....', '..............'],
}
