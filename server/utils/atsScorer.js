// 1. Canonical Skill & Competency Dictionary (add any domain-specific skills you want here)
const KNOWN_SKILLS = [
    // Multi-word & dotted tech first (longest-first masking prevents partial double counting)
    'natural language processing', 'object oriented programming', 'performance optimization',
    'integration testing', 'responsive design', 'stakeholder management', 'machine learning',
    'project management', 'product management', 'automation testing', 'business intelligence',
    'google analytics', 'financial modeling', 'github actions', 'data structures',
    'data visualization', 'data engineering', 'data modeling', 'data analysis',
    'cloud computing', 'ruby on rails', 'redux toolkit', 'react native', 'tailwind css',
    'material ui', 'spring boot', 'system design', 'unit testing', 'manual testing',
    'quality assurance', 'version control', 'technical support', 'supply chain',
    'deep learning', 'computer vision', 'scikit-learn', 'elasticsearch', 'microservices',
    'adobe xd', 'power bi', 'sql server', 'mern stack', 'mean stack', 'code review',
    'rest api', 'next.js', 'node.js', 'vue.js', 'nuxt.js', 'nest.js', 'three.js',
    'socket.io', 'asp.net', 'tailwind', 'ci/cd', 'ui/ux', 'tcp/ip',

    // Languages & Web
    'javascript', 'typescript', 'python', 'java', 'c++', 'c#', '.net', 'rust',
    'ruby', 'php', 'swift', 'kotlin', 'scala', 'sql', 'html', 'html5', 'css', 'css3', 'sass',

    // Frontend
    'react', 'angular', 'svelte', 'redux', 'zustand', 'bootstrap', 'shadcn',
    'webpack', 'vite', 'graphql', 'apollo', 'accessibility', 'wcag', 'seo',

    // Backend & Security
    'express', 'fastify', 'django', 'flask', 'fastapi', 'laravel', 'grpc',
    'websockets', 'serverless', 'oauth', 'jwt', 'rbac', 'sso', 'owasp', 'caching',

    // Databases & Queues
    'mongodb', 'mongoose', 'postgresql', 'mysql', 'sqlite', 'oracle', 'redis',
    'dynamodb', 'firebase', 'supabase', 'prisma', 'sequelize', 'kafka', 'rabbitmq',

    // Cloud, DevOps & Testing
    'aws', 'ec2', 's3', 'lambda', 'azure', 'gcp', 'docker', 'kubernetes',
    'terraform', 'ansible', 'jenkins', 'nginx', 'linux', 'bash', 'powershell',
    'git', 'github', 'gitlab', 'jest', 'vitest', 'cypress', 'playwright',
    'selenium', 'junit', 'pytest', 'tdd', 'agile', 'scrum', 'kanban', 'jira',

    // AI / Data / Design / Business
    'llm', 'rag', 'langchain', 'openai', 'gemini', 'tensorflow', 'pytorch',
    'pandas', 'numpy', 'tableau', 'spark', 'etl', 'algorithms', 'figma',
    'photoshop', 'illustrator', 'salesforce', 'hubspot', 'sap', 'crm', 'erp',
    'excel', 'autocad', 'solidworks', 'matlab', 'debugging', 'mentoring',
].sort((a, b) => b.length - a.length);

// 2. Alias / Synonym Normalization -> maps variants to canonical skills in KNOWN_SKILLS
const SYNONYM_MAP = {
    reactjs: 'react',
    'react.js': 'react',
    nodejs: 'node.js',
    'node js': 'node.js',
    nextjs: 'next.js',
    'next js': 'next.js',
    vuejs: 'vue.js',
    'vue js': 'vue.js',
    vue: 'vue.js',
    nestjs: 'nest.js',
    expressjs: 'express',
    'express.js': 'express',
    js: 'javascript',
    ts: 'typescript',
    py: 'python',
    golang: 'go',
    cpp: 'c++',
    csharp: 'c#',
    dotnet: '.net',
    postgres: 'postgresql',
    mongo: 'mongodb',
    k8s: 'kubernetes',
    tailwindcss: 'tailwind css',
    tailwind: 'tailwind css',
    scss: 'sass',
    restful: 'rest api',
    'rest apis': 'rest api',
    'restful api': 'rest api',
    'restful apis': 'rest api',
    microservice: 'microservices',
    cicd: 'ci/cd',
    'ci cd': 'ci/cd',
    'ui ux': 'ui/ux',
    'ux/ui': 'ui/ux',
    'ux ui': 'ui/ux',
    'amazon web services': 'aws',
    'google cloud platform': 'gcp',
    'google cloud': 'gcp',
    'microsoft azure': 'azure',
    ml: 'machine learning',
    dl: 'deep learning',
    nlp: 'natural language processing',
    'unit tests': 'unit testing',
    'automated testing': 'automation testing',
    oop: 'object oriented programming',
    mern: 'mern stack',
};

// 3. Comprehensive English + HR/JD Filler Stopwords (strictly lowercased)
const STOPWORDS = new Set([
    'a', 'an', 'the', 'and', 'or', 'but', 'nor', 'so', 'yet', 'for', 'in', 'on', 'at', 'to',
    'of', 'with', 'by', 'from', 'as', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
    'am', 'have', 'has', 'had', 'having', 'do', 'does', 'did', 'doing', 'done', 'will',
    'would', 'shall', 'should', 'could', 'can', 'may', 'might', 'must', 'need', 'needs',
    'this', 'that', 'these', 'those', 'it', 'its', 'itself', 'he', 'him', 'his', 'she',
    'her', 'hers', 'they', 'them', 'their', 'theirs', 'we', 'us', 'our', 'ours', 'you',
    'your', 'yours', 'i', 'me', 'my', 'mine', 'who', 'whom', 'whose', 'which', 'what',
    'whatever', 'whichever', 'whoever', 'where', 'wherever', 'when', 'whenever', 'while',
    'whilst', 'whereas', 'why', 'how', 'however', 'here', 'there', 'then', 'than', 'thus',
    'therefore', 'hence', 'moreover', 'furthermore', 'additionally', 'meanwhile', 'instead',
    'otherwise', 'indeed', 'if', 'unless', 'until', 'till', 'since', 'because', 'although',
    'though', 'whether', 'either', 'neither', 'both', 'each', 'every', 'all', 'any', 'some',
    'many', 'much', 'more', 'most', 'few', 'little', 'less', 'least', 'several', 'other',
    'another', 'such', 'same', 'own', 'no', 'not', 'none', 'nothing', 'anything',
    'everything', 'someone', 'anyone', 'everyone', 'nobody', 'everybody', 'anybody',
    'also', 'even', 'just', 'only', 'still', 'already', 'always', 'never', 'often',
    'sometimes', 'usually', 'generally', 'typically', 'normally', 'actually', 'really',
    'very', 'quite', 'rather', 'too', 'enough', 'almost', 'nearly', 'well', 'better',
    'best', 'good', 'great', 'high', 'higher', 'highest', 'low', 'lower', 'new', 'old',
    'first', 'second', 'third', 'last', 'next', 'previous', 'current', 'currently',
    'recent', 'recently', 'about', 'above', 'across', 'after', 'against', 'along', 'among',
    'around', 'before', 'behind', 'below', 'beneath', 'beside', 'between', 'beyond',
    'during', 'inside', 'into', 'near', 'off', 'onto', 'out', 'outside', 'over', 'past',
    'per', 'through', 'throughout', 'toward', 'towards', 'under', 'up', 'upon', 'via',
    'within', 'without', 'able', 'ability', 'achieve', 'across', 'action', 'active',
    'actively', 'add', 'added', 'adding', 'additional', 'advanced', 'align', 'allow',
    'allowing', 'apply', 'applying', 'approach', 'area', 'areas', 'assist', 'assisting',
    'associated', 'attention', 'available', 'background', 'base', 'based', 'basic',
    'become', 'begin', 'benefit', 'benefits', 'bring', 'build', 'building', 'built',
    'business', 'candidate', 'candidates', 'capable', 'career', 'case', 'cases',
    'challenge', 'challenges', 'change', 'changes', 'clear', 'clearly', 'client', 'clients',
    'close', 'closely', 'collaborate', 'collaborating', 'collaboration', 'collaborative',
    'come', 'common', 'communicate', 'communication', 'company', 'companies', 'complete',
    'complex', 'component', 'components', 'comprehensive', 'concept', 'concepts',
    'contribute', 'contributing', 'core', 'create', 'creating', 'critical', 'culture',
    'daily', 'day', 'days', 'deep', 'deeply', 'define', 'deliver', 'delivering',
    'delivery', 'demonstrate', 'demonstrated', 'depend', 'depending', 'describe',
    'detail', 'details', 'detailed', 'develop', 'developing', 'development', 'different',
    'direct', 'directly', 'diverse', 'drive', 'driven', 'driving', 'dynamic', 'effective',
    'effectively', 'efficient', 'efficiently', 'effort', 'efforts', 'employer', 'enable',
    'end', 'engage', 'engineer', 'engineering', 'enhance', 'ensure', 'ensuring', 'entire',
    'environment', 'environments', 'equal', 'equivalent', 'essential', 'establish', 'etc',
    'evaluate', 'example', 'excellent', 'existing', 'expand', 'expect', 'expected',
    'experience', 'experienced', 'experiences', 'expert', 'expertise', 'exposure',
    'extensive', 'external', 'familiar', 'familiarity', 'fast', 'paced', 'feature',
    'features', 'field', 'final', 'find', 'fit', 'flexible', 'focus', 'focused', 'follow',
    'following', 'form', 'forward', 'found', 'foundation', 'free', 'friendly', 'full',
    'fully', 'function', 'functional', 'functions', 'fundamental', 'fundamentals', 'future',
    'gain', 'general', 'generate', 'get', 'getting', 'give', 'given', 'global', 'goal',
    'goals', 'grow', 'growing', 'growth', 'guide', 'handle', 'handling', 'hands',
    'handson', 'help', 'helping', 'hire', 'hiring', 'hold', 'hour', 'hours', 'hybrid',
    'idea', 'ideal', 'ideally', 'identify', 'impact', 'implement', 'implementing',
    'implementation', 'important', 'improve', 'improving', 'improvement', 'include',
    'includes', 'including', 'increase', 'increasing', 'independent', 'independently',
    'individual', 'industry', 'information', 'initiative', 'innovative', 'input',
    'insight', 'insights', 'integrate', 'integrating', 'integration', 'interact',
    'interest', 'interested', 'internal', 'involve', 'involved', 'involving', 'issue',
    'issues', 'item', 'items', 'job', 'jobs', 'join', 'joining', 'keep', 'key', 'kind',
    'know', 'knowing', 'knowledge', 'known', 'large', 'larger', 'latest', 'launch', 'lead',
    'leading', 'learn', 'learning', 'level', 'levels', 'life', 'like', 'likely', 'limit',
    'limited', 'line', 'lines', 'list', 'live', 'local', 'location', 'long', 'longer',
    'look', 'looking', 'lot', 'love', 'made', 'main', 'mainly', 'maintain', 'maintaining',
    'maintenance', 'major', 'make', 'making', 'manage', 'managed', 'management', 'manager',
    'manner', 'market', 'match', 'matching', 'matter', 'mean', 'means', 'measure', 'meet',
    'meeting', 'member', 'members', 'method', 'methods', 'minimum', 'mission', 'modern',
    'month', 'months', 'mostly', 'move', 'moving', 'multi', 'multiple', 'name', 'native',
    'necessary', 'nice', 'non', 'note', 'number', 'numbers', 'numerous', 'objective',
    'objectives', 'offer', 'office', 'ongoing', 'online', 'onsite', 'open', 'operate',
    'operating', 'operation', 'operations', 'opportunities', 'opportunity', 'option',
    'options', 'order', 'organization', 'organizations', 'oriented', 'outcome', 'outcomes',
    'output', 'overall', 'overview', 'owner', 'ownership', 'pace', 'part', 'participate',
    'particular', 'particularly', 'partner', 'partners', 'passion', 'passionate', 'past',
    'path', 'pay', 'people', 'perform', 'performance', 'period', 'person', 'personal',
    'phase', 'place', 'plan', 'planning', 'plans', 'platform', 'platforms', 'play',
    'please', 'plus', 'point', 'points', 'policy', 'position', 'positions', 'positive',
    'possible', 'potential', 'power', 'practical', 'practice', 'practices', 'prefer',
    'preferred', 'prepare', 'present', 'previous', 'previously', 'primary', 'principle',
    'principles', 'prior', 'priority', 'proactive', 'proactively', 'problem', 'problems',
    'process', 'processes', 'processing', 'produce', 'product', 'products', 'professional',
    'professionals', 'profile', 'proficient', 'proficiency', 'program', 'programs',
    'progress', 'project', 'projects', 'promote', 'proper', 'properly', 'provide',
    'provided', 'provides', 'providing', 'purpose', 'push', 'put', 'qualification',
    'qualifications', 'qualified', 'quality', 'quick', 'quickly', 'range', 'rapid',
    'rapidly', 'rate', 'reach', 'read', 'ready', 'real', 'reason', 'receive', 'recent',
    'record', 'reduce', 'regarding', 'regular', 'related', 'relationship', 'relationships',
    'relevant', 'reliable', 'rely', 'remain', 'remote', 'report', 'reporting', 'reports',
    'request', 'require', 'required', 'requirement', 'requirements', 'requires', 'research',
    'resolve', 'resource', 'resources', 'respect', 'respective', 'respond',
    'responsibilities', 'responsibility', 'responsible', 'result', 'results', 'resume',
    'review', 'reviews', 'right', 'risk', 'role', 'roles', 'round', 'rule', 'rules',
    'run', 'running', 'salary', 'sample', 'scale', 'scaling', 'schedule', 'scope',
    'seamless', 'seamlessly', 'search', 'section', 'sector', 'secure', 'see', 'seek',
    'seeking', 'self', 'senior', 'sense', 'separate', 'serve', 'service', 'services',
    'set', 'setting', 'share', 'shared', 'short', 'show', 'side', 'significant', 'similar',
    'simple', 'simply', 'single', 'site', 'sites', 'size', 'skill', 'skilled', 'skills',
    'small', 'smart', 'smooth', 'soft', 'software', 'solid', 'solution', 'solutions',
    'solve', 'solving', 'something', 'soon', 'source', 'sources', 'space', 'speak',
    'special', 'specific', 'specifically', 'speed', 'staff', 'stage', 'standard',
    'standards', 'start', 'starting', 'state', 'statement', 'status', 'stay', 'step',
    'steps', 'store', 'story', 'strategy', 'strength', 'strong', 'strongly', 'structure',
    'structured', 'student', 'study', 'style', 'subject', 'submit', 'success',
    'successful', 'successfully', 'sufficient', 'suitable', 'summary', 'support',
    'supported', 'supporting', 'sure', 'system', 'systems', 'take', 'taking', 'talent',
    'target', 'task', 'tasks', 'team', 'teams', 'teamwork', 'tech', 'technical',
    'technique', 'techniques', 'technologies', 'technology', 'term', 'terms', 'test',
    'testing', 'thing', 'things', 'think', 'thinking', 'thought', 'three', 'time', 'times',
    'today', 'together', 'tool', 'tools', 'top', 'total', 'track', 'tracking', 'training',
    'transform', 'transition', 'transparent', 'trend', 'trends', 'true', 'truly', 'try',
    'trying', 'turn', 'two', 'type', 'types', 'unable', 'understand', 'understanding',
    'unique', 'unit', 'update', 'updated', 'updating', 'upgrade', 'usage', 'use', 'used',
    'useful', 'user', 'users', 'using', 'utilize', 'valid', 'value', 'values', 'various',
    'version', 'view', 'vision', 'vital', 'volume', 'want', 'wants', 'way', 'ways', 'web',
    'week', 'weeks', 'welcome', 'wide', 'widely', 'willing', 'win', 'wish', 'work',
    'worked', 'working', 'works', 'world', 'worth', 'write', 'writing', 'written',
    'year', 'years', 'yes', 'young', 'zero',
]);

const ACTION_VERBS = new Set([
    'achieved', 'architected', 'automated', 'built', 'created', 'delivered', 'deployed',
    'designed', 'developed', 'engineered', 'enhanced', 'implemented', 'improved',
    'increased', 'integrated', 'launched', 'led', 'maintained', 'migrated', 'optimized',
    'reduced', 'refactored', 'resolved', 'scaled', 'spearheaded', 'streamlined',
]);

function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function cleanPunctuation(text) {
    return text
        .replace(/[\u2018\u2019]/g, "'")
        .replace(/[\u201C\u201D]/g, '"')
        .replace(/[\u2013\u2014•▪●✓✔]/g, ' ');
}

function normalizeAliases(text) {
    let out = cleanPunctuation(text).toLowerCase();
    for (const [alias, canonical] of Object.entries(SYNONYM_MAP)) {
        const regex = new RegExp(`(?<![a-z0-9.#])${escapeRegex(alias)}(?![a-z0-9.#])`, 'g');
        out = out.replace(regex, canonical);
    }
    return out;
}

// Extract known skills longest-first & return remaining unmasked text for out-of-dictionary scan
function extractKnownSkillsFromText(rawText) {
    let remaining = normalizeAliases(rawText);
    const found = new Set();

    for (const skill of KNOWN_SKILLS) {
        const regex = new RegExp(`(?<![a-z0-9+#])${escapeRegex(skill)}(?![a-z0-9+#])`, 'g');
        if (regex.test(remaining)) {
            found.add(skill);
            remaining = remaining.replace(regex, ' ');
        }
    }

    // Case-sensitive handling for Go (Golang) and C language so English "go" / "c" never misfires
    const cleanedRaw = cleanPunctuation(rawText);
    if (/(?<![a-zA-Z0-9])Go(?![a-zA-Z0-9])(?!\s+(to|beyond|into|live|back|ahead|through|for|with|on|up|down|out|off|above)\b)/.test(cleanedRaw)) {
        found.add('go');
    }
    if (/(?:^|[\s,/(])C(?=[,\s/)]|$)/.test(cleanedRaw) && /\b(c\+\+|embedded|linux|kernel|programming|python|java|rust)\b/i.test(cleanedRaw)) {
        found.add('c');
    }

    return { found, remainingLower: remaining };
}

// Only capture out-of-dictionary words if they are real acronyms, CamelCase tools, or tech identifiers
function extractSpecializedUnknownTerms(rawLine) {
    const cleaned = cleanPunctuation(rawLine);
    const tokens = cleaned
        .replace(/[,:;()[\]{}"'!?]/g, ' ')
        .split(/\s+/)
        .map((t) => t.replace(/^\.+|\.+$/g, ''))
        .filter(Boolean);

    const terms = new Set();

    for (const token of tokens) {
        const lower = token.toLowerCase();
        if (STOPWORDS.has(lower)) continue;
        if (lower.length < 2 || lower.length > 35) continue;
        if (/^\d+([+%]|st|nd|rd|th|yrs?|k|m)?$/i.test(lower)) continue; // skip numbers/years/durations

        const isUpperAcronym = /^[A-Z]{2,8}$/.test(token); // e.g., HIPAA, GDPR, CRM, SaaS
        const isCamelOrPascalTech = /^[a-zA-Z]+[A-Z][a-zA-Z0-9]*$/.test(token) && /[a-z]/.test(token); // e.g., GraphQL, FastAPI, LangChain
        const hasTechCharsOrDigits =
            (/[a-z]/.test(lower) && /\d/.test(lower) && !/^\d/.test(lower)) || // e.g., web3, oauth2, es6, s3
            /[+#.]/.test(token); // e.g., three.js, socket.io

        if (isUpperAcronym || isCamelOrPascalTech || hasTechCharsOrDigits) {
            terms.add(SYNONYM_MAP[lower] || lower);
        }
    }

    return terms;
}

function extractWeightedJdKeywords(jobDescription) {
    const lines = jobDescription.split(/\r?\n/);
    const weights = new Map();
    let sectionWeight = 1;

    for (const line of lines) {
        const lower = line.toLowerCase();

        if (/(required|requirements|must have|qualifications|core skills|tech stack|mandatory)/.test(lower)) {
            sectionWeight = 2;
        } else if (/(nice to have|preferred|bonus|good to have|optional)/.test(lower)) {
            sectionWeight = 0.75;
        } else if (/(equal opportunity|benefits|perks|compensation|what we offer)/.test(lower)) {
            sectionWeight = 0.5;
        }

        const { found: knownInLine } = extractKnownSkillsFromText(line);
        const unknownInLine = extractSpecializedUnknownTerms(line);

        for (const term of new Set([...knownInLine, ...unknownInLine])) {
            weights.set(term, Math.min(4, (weights.get(term) || 0) + sectionWeight));
        }
    }

    return weights;
}

function tokenizeNonStopwords(text) {
    return normalizeAliases(text)
        .replace(/[,:;()[\]{}"'!?/]/g, ' ')
        .split(/\s+/)
        .map((t) => t.replace(/^\.+|\.+$/g, ''))
        .filter((t) => t.length >= 2 && !STOPWORDS.has(t) && !/^\d+$/.test(t));
}

function computeCosineSimilarity(tokensA, tokensB) {
    const tfA = new Map();
    const tfB = new Map();
    for (const t of tokensA) tfA.set(t, (tfA.get(t) || 0) + 1);
    for (const t of tokensB) tfB.set(t, (tfB.get(t) || 0) + 1);

    const vocab = new Set([...tfA.keys(), ...tfB.keys()]);
    let dot = 0;
    let magA = 0;
    let magB = 0;

    for (const term of vocab) {
        const wA = tfA.has(term) ? 1 + Math.log(tfA.get(term)) : 0;
        const wB = tfB.has(term) ? 1 + Math.log(tfB.get(term)) : 0;
        dot += wA * wB;
        magA += wA * wA;
        magB += wB * wB;
    }

    if (magA === 0 || magB === 0) return 0;
    const rawCosine = dot / (Math.sqrt(magA) * Math.sqrt(magB));
    return Math.min(100, Math.round((rawCosine / 0.5) * 100));
}

function evaluateStructure(resumeText) {
    const lower = resumeText.toLowerCase();
    const wordCount = resumeText.trim().split(/\s+/).length;

    const hasEmail = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(resumeText);
    const hasPhone = /(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{3}\)?[\s.-]?)?\d{3}[\s.-]?\d{4}/.test(resumeText);
    const hasLinks = /(linkedin\.com|github\.com|portfolio|gitlab\.com)/i.test(resumeText);

    const sectionPatterns = {
        experience: /\b(experience|employment|work history)\b/,
        education: /\b(education|academic|university|degree)\b/,
        skills: /\b(skills|technologies|tech stack|competencies)\b/,
        projectsOrSummary: /\b(projects|summary|objective|profile)\b/,
    };

    const sectionsFound = Object.entries(sectionPatterns)
        .filter(([, regex]) => regex.test(lower))
        .map(([name]) => name);

    let score = 0;
    if (hasEmail) score += 20;
    if (hasPhone) score += 15;
    if (hasLinks) score += 15;
    score += Math.min(40, sectionsFound.length * 10);
    if (wordCount >= 250 && wordCount <= 1200) score += 10;
    else if (wordCount >= 150 && wordCount <= 1600) score += 5;

    return { score, hasEmail, hasPhone, hasLinks, sectionsFound, wordCount };
}

function evaluateImpact(resumeText) {
    const metricMatches =
        resumeText.match(/\b(?!19\d\d|20\d\d)\d+(?:\.\d+)?(?:\s*%|\+|x\b|k\b|m\b|ms\b)/gi) || [];
    const rawWords = cleanPunctuation(resumeText).toLowerCase().split(/\W+/);
    const verbHits = rawWords.filter((w) => ACTION_VERBS.has(w)).length;

    return {
        score: Math.min(60, metricMatches.length * 10) + Math.min(40, verbHits * 5),
        metricsCount: metricMatches.length,
    };
}

export function calculateAtsScore(resumeText, jobDescription) {
    const jdKeywords = extractWeightedJdKeywords(jobDescription);
    const { found: resumeKnown } = extractKnownSkillsFromText(resumeText);
    const resumeSpecialized = extractSpecializedUnknownTerms(resumeText);
    const resumeSkillSet = new Set([...resumeKnown, ...resumeSpecialized]);
    const normalizedResume = normalizeAliases(resumeText);

    const matched = [];
    const missing = [];
    let totalWeight = 0;
    let matchedWeight = 0;

    for (const [term, weight] of jdKeywords.entries()) {
        totalWeight += weight;

        const exactBoundary = new RegExp(`(?<![a-z0-9+#])${escapeRegex(term)}(?![a-z0-9+#])`, 'i');
        const isMatch = resumeSkillSet.has(term) || exactBoundary.test(normalizedResume);

        if (isMatch) {
            matchedWeight += weight;
            matched.push({ term, weight });
        } else {
            missing.push({ term, weight });
        }
    }

    matched.sort((a, b) => b.weight - a.weight || a.term.localeCompare(b.term));
    missing.sort((a, b) => b.weight - a.weight || a.term.localeCompare(b.term));

    const keywordScore = totalWeight > 0 ? Math.round((matchedWeight / totalWeight) * 100) : 0;
    const similarityScore = computeCosineSimilarity(
        tokenizeNonStopwords(resumeText),
        tokenizeNonStopwords(jobDescription)
    );
    const structure = evaluateStructure(resumeText);
    const impact = evaluateImpact(resumeText);

    const atsScore = Math.round(
        0.5 * keywordScore +
        0.2 * similarityScore +
        0.15 * structure.score +
        0.15 * impact.score
    );

    return {
        atsScore,
        breakdown: {
            keywordScore,
            similarityScore,
            structureScore: structure.score,
            impactScore: impact.score,
        },
        matchedKeywords: matched.slice(0, 35).map((k) => k.term),
        missingKeywords: missing.slice(0, 35).map((k) => k.term),
        checks: {
            hasEmail: structure.hasEmail,
            hasPhone: structure.hasPhone,
            hasLinks: structure.hasLinks,
            wordCount: structure.wordCount,
            sectionsFound: structure.sectionsFound,
            metricsCount: impact.metricsCount,
        },
    };
}