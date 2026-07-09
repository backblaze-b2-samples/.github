const featuredItems = [
  ['vibe-coding-starter-kit', 'foundations', 'Full-stack TypeScript and Python starter kit with uploads, file browsing, and B2 already integrated.'],
  ['b2-browser-upload', 'foundations', 'Direct browser uploads using the B2 Native and S3-Compatible APIs.'],
  ['b2-python-s3-sample', 'foundations', 'A focused Python and boto3 quick start for the S3-Compatible API.'],
  ['browser-multipart-upload-compress-data', 'foundations', 'A browser pattern for large-object multipart uploads and compression.'],
  ['b2-data-encryption', 'foundations', 'Practical examples of B2 encryption options.'],
  ['b2-mcp-server', 'foundations', 'B2 tools for AI workflows across Native, S3-Compatible, Partner, and Backup APIs.'],
  ['b2-event-broker', 'resilience', 'Forward B2 Event Notifications to multiple subscribers.'],
  ['cloudflare-b2', 'integrations', 'Provide controlled access to a private B2 bucket through a Cloudflare Worker.'],
  ['agentic-rag-vector-starter-kit', 'ai', 'A full RAG starter kit with document ingestion, citations, and B2-backed storage.'],
  ['ai-audio-starter-kit', 'ai', 'A reusable foundation for B2-backed AI audio applications.'],
  ['duckdb-query-in-place', 'lakehouse', 'Run SQL directly against Parquet, CSV, and JSON stored in B2.'],
  ['iceberg-feature-store', 'lakehouse', 'Build a versioned feature store and data lakehouse on B2.'],
  ['lance-multimodal-search', 'ai', 'Multimodal search using a LanceDB index stored directly in B2.'],
  ['b2-pixeltable-multimodal-data', 'lakehouse', 'Use Pixeltable with B2 for multimodal datasets and queries.'],
  ['notebooks', 'ai', 'Low-friction notebooks for B2 AI and data workflows.'],
  ['b2-transformers-video-object-detection', 'media', 'Run real-time browser object detection and store results in B2.'],
  ['video-semantic-search', 'media', 'Search a video archive with natural language and timestamped results.'],
  ['yt-dlp-vod-archiver', 'media', 'Archive VOD and live streams to B2 with a browseable interface.'],
  ['paddleocr-document-archive', 'media', 'Build a self-hosted searchable document archive backed by B2.'],
  ['deoldify-archive-colorizer', 'media', 'Restore and preserve archival images and film with B2.'],
  ['demucs-stem-archive', 'media', 'Split and archive audio stems with a B2-backed media library.'],
  ['openclaw-b2-sync-backup', 'resilience', 'Encrypted automatic backup and sync of OpenClaw state.'],
  ['b2-integration-mountpoint-csi', 'integrations', 'Use the S3 CSI driver with B2 Cloud Object Storage.'],
  ['neocloud-partner-vibe-kit', 'integrations', 'A reference package for a B2-backed multi-tenant storage platform.'],
  ['b2-partner-portal', 'integrations', 'Example portal for the Backblaze B2 Partner API.'],
  ['b2-genai-calculators', 'integrations', 'Explore B2 economics for GenAI and neocloud workloads.'],
  ['backblaze-frameio', 'integrations', 'Move data between Backblaze B2 and Frame.io.'],
  ['eval-vault', 'ai', 'Archive LLM evaluation inputs, outputs, scores, and traces in B2.']
];

const browseByLane = {
  foundations: [
    'encryption', 'multithreaded-downloader-js', 'live-read-demo', 'b2-node-thumbnail-demo', 'b2-zip-files'
  ],
  integrations: [
    'b2fs4chia', 'veeam-instant-recovery-tf', 'cloudflare-b2-proxy', 'b2-transcoder-worker', 'b2-video-sharing-example', 'b2-iconik-plugin', 'rising-cloud-b2-demo', 'fastly-on-demand-migration', 'node-copy-http', 'fastly-b2-multiregion', 'b2-transloadit-example', 'fastly-b2-rust', 'django-42-example', 'fastly-compute-rust-rbac', 'b2-twelvelabs-example', 'node-hubspot-webhook', 'neocloud-partner-portal'
  ],
  lakehouse: [
    'drivestats2iceberg', 'drivestats_csv', 'trino-getting-started-b2', 'lakefs-on-b2-quickstart', 'github-traffic-to-parquet', 'b2-liveread-pixeltable'
  ],
  ai: [
    'ai-rag-examples', 'ai-agent-demo', 'ai-rag-app', 'pytorch-mnist-b2', 'image-generation-prompt-flow', 'firewatch-agent', 'lancedb-b2-demo', 'arxiv-insight-briefs-nvidia-nemotron', 'voice-memo-ai-second-brain', 'ai-meeting-notes', 'ai-music-studio', 'deep-research-agent-app', 'prompt-showdown', 'lerobot-b2-streaming'
  ],
  media: [
    'b2-whisper-transformersjs-transcriber', 'b2-transformerjs-background-removal', 'b2-transformersjs-text-to-speech', 'b2-zeroshot-image-classifier', 'video-to-insights-nvidia-parakeet-llama', 'gpt-realtime-whisper-live-transcript-redactor', 'gpt-realtime-translate-live-event-interpreter', 'gpt-realtime-2-customer-support-voice-agent', 'ai-audiobook-generator', 'ai-avatar-video-generator', 'docs-to-podcast', 'comic-storyboard-b2', 'lora-training-studio', 'ai-sticker-pack-generator', 'personal-video-ai-search', 'ai-headshot-studio', 'supervision-sports-highlights', 'yolo11-batch-detection-pipeline', 'frigate-nvr-archive', 'sam2-mask-dataset-builder', 'music-tagging-search', 'whisperx-diarized-archive', 'ai-moodboard-generator', 'ai-product-photo-studio', 'ai-shorts-generator', 'ai-video-upscaler-restore', 'albumentations-dataset-augmentation', 'whisper-dataset-builder', 'whisper-subtitle-pipeline', 'bytetrack-dataset-builder', 'mmaction2-action-dataset-builder', 'qwen-video-chapters', 'rife-frame-interpolation-pipeline', 'videohash-deduplication', 'nudenet-video-moderation', 'donut-receipt-parser'
  ],
  resilience: [
    'b2_count_versions', 'download_file_in_loop', 'show-historical-versions', 'b2listen', 'event-notifications-demo', 's3-copier'
  ]
};

const laneLabels = {
  foundations: 'Foundations',
  integrations: 'Integrations',
  lakehouse: 'Data lakehouse',
  ai: 'AI and agents',
  media: 'Media and vision',
  resilience: 'Resilience'
};

const catalogItems = [
  ...featuredItems.map(([name, lane, summary]) => ({ name, lane, summary, featured: true })),
  ...Object.entries(browseByLane).flatMap(([lane, names]) => names.map((name) => ({
    name,
    lane,
    summary: `Explore this ${laneLabels[lane].toLowerCase()} example.`,
    featured: false
  })))
];

const catalogGrid = document.getElementById('catalog-grid');
const catalogSearch = document.getElementById('catalog-search');
const catalogCount = document.getElementById('catalog-count');
const emptyState = document.getElementById('empty-state');
const themeToggle = document.getElementById('theme-toggle');
const filterButtons = [...document.querySelectorAll('.filter-button')];
const laneCards = [...document.querySelectorAll('[data-lane-target]')];
let activeFilter = 'all';

function repositoryUrl(name) {
  return `https://github.com/backblaze-b2-samples/${name}`;
}

function renderCatalog() {
  const term = catalogSearch.value.trim().toLowerCase();
  const visibleItems = catalogItems.filter((item) => {
    const matchesLane = activeFilter === 'all' || item.lane === activeFilter;
    const matchesTerm = !term || `${item.name} ${item.summary} ${laneLabels[item.lane]}`.toLowerCase().includes(term);
    return matchesLane && matchesTerm;
  });

  catalogGrid.innerHTML = visibleItems.map((item) => `
    <a class="catalog-card" href="${repositoryUrl(item.name)}">
      <span class="card-topline">${item.featured ? 'Featured · ' : ''}${laneLabels[item.lane]}</span>
      <h3>${item.name}</h3>
      <p>${item.summary}</p>
      <span class="card-footer">Open repository <span aria-hidden="true">↗</span></span>
    </a>
  `).join('');

  catalogCount.textContent = `${visibleItems.length} ${visibleItems.length === 1 ? 'example' : 'examples'}`;
  emptyState.hidden = visibleItems.length !== 0;
}

function setFilter(filter) {
  activeFilter = filter;
  filterButtons.forEach((button) => {
    const selected = button.dataset.filter === filter;
    button.classList.toggle('is-active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  renderCatalog();
  document.getElementById('catalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

filterButtons.forEach((button) => button.addEventListener('click', () => setFilter(button.dataset.filter)));
laneCards.forEach((card) => card.addEventListener('click', () => setFilter(card.dataset.laneTarget)));
catalogSearch.addEventListener('input', renderCatalog);

function setTheme(theme) {
  const isDark = theme === 'dark';
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.textContent = isDark ? 'Light mode' : 'Dark mode';
  window.localStorage.setItem('b2-samples-theme', theme);
}

const storedTheme = window.localStorage.getItem('b2-samples-theme');
setTheme(storedTheme === 'dark' || storedTheme === 'light'
  ? storedTheme
  : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
themeToggle.addEventListener('click', () => {
  setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
});
renderCatalog();
