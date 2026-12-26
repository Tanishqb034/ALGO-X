export interface SystemDesignItem {
  id: number;
  title: string;
  type: 'HLD' | 'LLD';
  companies: string[];
  articleUrl: string;
  youtubeUrl: string;
  overview: string;
  keyComponents: string[];
}

export const TOP_32_SYSTEM_DESIGN: SystemDesignItem[] = [
  // HLD (1 to 22)
  {
    id: 1,
    title: 'Design a Rate Limiter',
    type: 'HLD',
    companies: ['Stripe', 'Uber', 'Amazon', 'Google', 'Microsoft', 'ByteDance', 'Coinbase'],
    articleUrl: 'https://bytebytego.com/courses/system-design-interview/design-a-rate-limiter',
    youtubeUrl: 'https://www.youtube.com/results?search_query=design+a+rate+limiter+system+design',
    overview: 'Throttles client requests to protect backends from DDoS attacks and API abuse using algorithms like Token Bucket, Leaky Bucket, and Sliding Window Counter.',
    keyComponents: ['API Gateway Reverse Proxy', 'Distributed Redis Cache (Sliding Window)', 'Rules Engine Configuration', 'HTTP 429 Status Handler']
  },
  {
    id: 2,
    title: 'Design TinyURL',
    type: 'HLD',
    companies: ['Amazon', 'Google', 'Microsoft', 'Meta', 'Uber', 'ByteDance', 'Atlassian', 'Pinterest'],
    articleUrl: 'https://bytebytego.com/courses/system-design-interview/design-a-url-shortener',
    youtubeUrl: 'https://www.youtube.com/results?search_query=design+tinyurl+system+design',
    overview: 'High-throughput URL shortening service capable of redirecting billions of clicks using Base62 encoding and distributed Snowflake ID generation.',
    keyComponents: ['Base62 Encoding Service', 'Distributed ID Generator', 'Redis Cache (LRU Eviction)', 'Cassandra / PostgreSQL Store', 'HTTP 301 vs 302 Redirect Handler']
  },
  {
    id: 3,
    title: 'Design Twitter',
    type: 'HLD',
    companies: ['Meta', 'Twitter/X', 'Uber', 'Microsoft', 'Amazon', 'Snap', 'Pinterest', 'LinkedIn'],
    articleUrl: 'https://www.geeksforgeeks.org/design-twitter-a-system-design-interview-question/',
    youtubeUrl: 'https://www.youtube.com/results?search_query=design+twitter+system+design',
    overview: 'Scalable microblogging platform featuring real-time fanout-on-write timelines for regular users and fanout-on-read for celebrity accounts.',
    keyComponents: ['Tweet Ingestion Service', 'Redis Timeline Cache (Home Feed)', 'Hybrid Fanout Engine', 'Social Graph DB (Neo4j/FlockDB)', 'Media CDN']
  },
  {
    id: 4,
    title: 'Design YouTube',
    type: 'HLD',
    companies: ['Google', 'Netflix', 'Amazon', 'Meta', 'Twitch', 'Disney+', 'Hulu', 'Hotstar'],
    articleUrl: 'https://bytebytego.com/courses/system-design-interview/design-youtube',
    youtubeUrl: 'https://www.youtube.com/results?search_query=design+youtube+system+design',
    overview: 'Global video streaming architecture handling video chunking, multi-resolution transcoding (HLS/DASH), and geo-distributed CDN edge caching.',
    keyComponents: ['Video Transcoding Pipeline', 'Blob Storage (S3 / GCS)', 'Global CDN Edge Nodes', 'Metadata DB (Cassandra/CockroachDB)', 'Recommendation Engine']
  },
  {
    id: 5,
    title: 'Design Google Drive',
    type: 'HLD',
    companies: ['Google', 'Dropbox', 'Microsoft', 'Amazon', 'Box', 'Apple', 'Atlassian'],
    articleUrl: 'https://bytebytego.com/courses/system-design-interview/design-google-drive',
    youtubeUrl: 'https://www.youtube.com/results?search_query=design+google+drive+dropbox+system+design',
    overview: 'Distributed cloud file storage supporting block-level delta synchronization, deduplication, conflict resolution, and offline sync.',
    keyComponents: ['Block Server (Chunking & Hashing)', 'S3 Blob Storage', 'Metadata Database', 'Notification Service (WebSockets)', 'Synchronization Client']
  },
  {
    id: 6,
    title: 'Design Google Maps',
    type: 'HLD',
    companies: ['Google', 'Uber', 'Grab', 'Apple', 'Lyft', 'DoorDash', 'Zomato'],
    articleUrl: 'https://bytebytego.com/courses/system-design-interview/design-google-maps',
    youtubeUrl: 'https://www.youtube.com/results?search_query=design+google+maps+system+design',
    overview: 'Real-time navigation and geocoding platform utilizing Geohash / S2 spatial indexing, Dijkstra/A* routing, and live traffic telemetry ingestion.',
    keyComponents: ['Tile Rendering Service', 'Spatial Indexer (Google S2/H3)', 'Shortest Path Graph Router', 'Kafka Telemetry Pipeline', 'ETA Estimator']
  },
  {
    id: 7,
    title: 'Design a Key-Value Store',
    type: 'HLD',
    companies: ['Amazon', 'Google', 'Microsoft', 'Uber', 'Oracle', 'Apple', 'LinkedIn', 'Twitter/X'],
    articleUrl: 'https://bytebytego.com/courses/system-design-interview/design-a-key-value-store',
    youtubeUrl: 'https://www.youtube.com/results?search_query=design+a+key+value+store+system+design',
    overview: 'Distributed Dynamo-style key-value store with consistent hashing, SSTable/LSM-tree storage engine, vector clocks, and quorum replication (W+R>N).',
    keyComponents: ['Consistent Hash Ring', 'LSM-Tree & Memtable Engine', 'Gossip Protocol Node Failure Detector', 'Sloppy Quorum & Hinted Handoff', 'Bloom Filters']
  },
  {
    id: 8,
    title: 'Design a Distributed Message Queue',
    type: 'HLD',
    companies: ['Amazon', 'LinkedIn', 'Uber', 'Confluent', 'Google', 'Kafka', 'Pinterest', 'Airbnb'],
    articleUrl: 'https://bytebytego.com/courses/system-design-interview/design-a-distributed-message-queue',
    youtubeUrl: 'https://www.youtube.com/results?search_query=design+a+distributed+message+queue+kafka+system+design',
    overview: 'High-throughput, append-only distributed commit log similar to Apache Kafka, supporting partition replication and consumer groups.',
    keyComponents: ['Partitioned Commit Log', 'Zero-Copy OS Disk Transfer', 'Zookeeper/KRaft Consensus Coordinator', 'Replica In-Sync Set (ISR)', 'Consumer Offset Tracker']
  },
  {
    id: 9,
    title: 'Design a News Feed System',
    type: 'HLD',
    companies: ['Meta', 'LinkedIn', 'Twitter/X', 'Instagram', 'TikTok', 'Quora', 'Pinterest'],
    articleUrl: 'https://bytebytego.com/courses/system-design-interview/design-a-news-feed-system',
    youtubeUrl: 'https://www.youtube.com/results?search_query=design+a+news+feed+system+system+design',
    overview: 'Chronological and rank-ordered news feed publisher utilizing fanout pipelines, caching layers, and machine learning scoring services.',
    keyComponents: ['Feed Publishing API', 'Fanout Worker Pool', 'News Feed Cache Cluster', 'Ranking & ML Scoring Model', 'Social Graph Service']
  },
  {
    id: 10,
    title: 'Design Stock Exchange System',
    type: 'HLD',
    companies: ['Goldman Sachs', 'Morgan Stanley', 'JPMorgan', 'Robinhood', 'Zerodha', 'Citadel', 'Two Sigma', 'Coinbase'],
    articleUrl: 'https://www.geeksforgeeks.org/design-stock-trading-system-system-design/',
    youtubeUrl: 'https://www.youtube.com/results?search_query=design+stock+exchange+trading+system+design',
    overview: 'Ultra-low-latency matching engine using Price-Time Priority (FIFO), ring buffers (LMAX Disruptor), deterministic WAL, and multicast order books.',
    keyComponents: ['LMAX Disruptor In-Memory Queue', 'Price-Time Limit Order Book (LOB)', 'Write-Ahead Log (WAL)', 'Market Data Multicast Feed', 'Clearing & Settlement Gateway']
  },
  {
    id: 11,
    title: 'Design Google Docs',
    type: 'HLD',
    companies: ['Google', 'Atlassian', 'Microsoft', 'Notion', 'Figma', 'Quip', 'Apple'],
    articleUrl: 'https://bytebytego.com/courses/system-design-interview/design-collaborative-editor',
    youtubeUrl: 'https://www.youtube.com/results?search_query=design+google+docs+system+design',
    overview: 'Collaborative real-time rich-text editor using Operational Transformation (OT) or Conflict-Free Replicated Data Types (CRDTs) over WebSockets.',
    keyComponents: ['OT / CRDT Resolution Engine', 'Stateful WebSocket Gateways', 'Document Revision Time-Travel Store', 'Snapshot Service', 'Access Control Layer']
  },
  {
    id: 12,
    title: 'Design a Web Crawler',
    type: 'HLD',
    companies: ['Google', 'Microsoft', 'Amazon', 'Uber', 'Yahoo', 'Baidu', 'Pinterest'],
    articleUrl: 'https://bytebytego.com/courses/system-design-interview/design-a-web-crawler',
    youtubeUrl: 'https://www.youtube.com/results?search_query=design+a+web+crawler+system+design',
    overview: 'Distributed web scraping pipeline parsing billions of URLs with politeness filters, robots.txt compliance, and fingerprint deduplication.',
    keyComponents: ['URL Frontier (Priority & Politeness Queues)', 'DNS Resolver Cache', 'HTML Fetcher & Parser', 'Content Deduplication (SimHash)', 'Document Inverted Indexer']
  },
  {
    id: 13,
    title: 'Design Tinder',
    type: 'HLD',
    companies: ['Match Group', 'Bumble', 'Uber', 'Meta', 'OkCupid', 'Hinge', 'TikTok'],
    articleUrl: 'https://www.geeksforgeeks.org/system-design-tinder-a-dating-application/',
    youtubeUrl: 'https://www.youtube.com/results?search_query=design+tinder+system+design',
    overview: 'Location-aware matching app using geospatial sharding, mutual like mutual match detection with Redis sets, and recommendation algorithms.',
    keyComponents: ['Geo-Sharded User DB', 'Swipe Ingestion Stream', 'Mutual Match Detector (Redis)', 'Ephemeral Chat Service', 'Recommendation Ranker']
  },
  {
    id: 14,
    title: 'Design ChatGPT System',
    type: 'HLD',
    companies: ['OpenAI', 'Microsoft', 'Google', 'Meta', 'Anthropic', 'xAI', 'Cohere'],
    articleUrl: 'https://www.geeksforgeeks.org/system-design-chatgpt/',
    youtubeUrl: 'https://www.youtube.com/results?search_query=design+chatgpt+system+design',
    overview: 'Conversational LLM infrastructure managing server-sent events (SSE) token streaming, KV caching, GPU inference clusters, and context window truncation.',
    keyComponents: ['SSE Streaming Gateway', 'GPU Inference Cluster (vLLM / TensorRT-LLM)', 'KV Cache Storage', 'Prompt Vector DB (Pinecone/Milvus)', 'Safety Moderation Filter']
  },
  {
    id: 15,
    title: 'Design a Hotel Booking System',
    type: 'HLD',
    companies: ['Airbnb', 'Booking.com', 'Expedia', 'MakeMyTrip', 'Uber', 'Agoda', 'OYO'],
    articleUrl: 'https://bytebytego.com/courses/system-design-interview/design-a-hotel-reservation-system',
    youtubeUrl: 'https://www.youtube.com/results?search_query=design+a+hotel+reservation+system+system+design',
    overview: 'Distributed reservation system with inventory management, double-booking prevention, 2PC / Saga distributed transactions, and temporary holds.',
    keyComponents: ['Inventory Calendar Service', 'Distributed Lock (Redlock/Optimistic Lock)', 'Saga Transaction Coordinator', 'Payment Processing Webhook', 'Cancellation Reversion Worker']
  },
  {
    id: 16,
    title: 'Design Netflix',
    type: 'HLD',
    companies: ['Netflix', 'Amazon Prime', 'Disney+', 'Hulu', 'Google', 'Hotstar', 'Twitch'],
    articleUrl: 'https://www.geeksforgeeks.org/system-design-netflix-a-complete-architecture/',
    youtubeUrl: 'https://www.youtube.com/results?search_query=design+netflix+system+design',
    overview: 'On-demand video platform powered by Open Connect CDN appliances, adaptive bitrate streaming, microservice orchestration, and personalized playback telemetry.',
    keyComponents: ['Open Connect CDN Architecture', 'Adaptive Bitrate Transcoder', 'Playback Telemetry Collector', 'User Profile Cassandra DB', 'Personalized Homepage ML Service']
  },
  {
    id: 17,
    title: 'Design Reddit',
    type: 'HLD',
    companies: ['Reddit', 'Meta', 'Pinterest', 'Twitter/X', 'Quora', 'Discord'],
    articleUrl: 'https://www.geeksforgeeks.org/system-design-of-reddit/',
    youtubeUrl: 'https://www.youtube.com/results?search_query=design+reddit+system+design',
    overview: 'Community-driven discussion platform with nested comment trees, real-time vote counting (eventual consistency), and subreddit feed generation.',
    keyComponents: ['Post & Nested Comment Store (PostgreSQL / DynamoDB)', 'Vote Aggregation Service', 'Subreddit Hot/Top/New Ranking Engine', 'Anti-Spam & Shadowban Worker', 'CDN Cache']
  },
  {
    id: 18,
    title: 'Design Uber',
    type: 'HLD',
    companies: ['Uber', 'Lyft', 'Grab', 'Ola', 'Amazon', 'DiDi', 'Bolt', 'GoJek'],
    articleUrl: 'https://www.geeksforgeeks.org/system-design-of-uber-app-a-complete-architecture/',
    youtubeUrl: 'https://www.youtube.com/results?search_query=design+uber+system+design',
    overview: 'Ride-hailing platform tracking millions of drivers in real-time using Uber H3 hexagonal spatial indexing, dispatch matching, and dynamic surge pricing.',
    keyComponents: ['Driver Location Ingestion (H3 Spatial Cells)', 'Dispatch Matching Engine', 'Surge Pricing Service', 'Routing & Navigation Engine', 'Payment & Rating Service']
  },
  {
    id: 19,
    title: 'Design WhatsApp',
    type: 'HLD',
    companies: ['Meta', 'Telegram', 'Discord', 'Google', 'Signal', 'Slack', 'Apple'],
    articleUrl: 'https://bytebytego.com/courses/system-design-interview/design-a-chat-system',
    youtubeUrl: 'https://www.youtube.com/results?search_query=design+whatsapp+chat+system+system+design',
    overview: 'End-to-end encrypted messaging service maintaining millions of persistent TCP connections, offline message queuing, and group chat broadcast.',
    keyComponents: ['Erlang / WebSocket Gateway', 'Message Queue (Mnesia / Cassandra)', 'Push Notification Service (APNs/FCM)', 'Signal Protocol Cryptography', 'Media Store']
  },
  {
    id: 20,
    title: 'Design LeetCode',
    type: 'HLD',
    companies: ['Google', 'Amazon', 'Microsoft', 'HackerRank', 'Codeforces', 'Atlassian'],
    articleUrl: 'https://www.geeksforgeeks.org/design-an-online-judge-system-leetcode/',
    youtubeUrl: 'https://www.youtube.com/results?search_query=design+leetcode+online+judge+system+design',
    overview: 'Online code evaluation judge system running untrusted user submissions in isolated sandbox containers with timeout, memory, and security bounds.',
    keyComponents: ['Sandboxed Execution Worker (Docker / gVisor)', 'Code Submission Priority Queue', 'Test Case Validator', 'Leaderboard Redis ZSet', 'Problem Metadata Database']
  },
  {
    id: 21,
    title: 'Design Instagram',
    type: 'HLD',
    companies: ['Meta', 'Snapchat', 'Pinterest', 'TikTok', 'VSCO', 'Flickr'],
    articleUrl: 'https://www.geeksforgeeks.org/system-design-instagram/',
    youtubeUrl: 'https://www.youtube.com/results?search_query=design+instagram+system+design',
    overview: 'Photo-sharing social network with high write throughput, geo-distributed image storage, timeline caching, and real-time activity graphs.',
    keyComponents: ['Photo Ingestion & Compression Service', 'Blob Storage (S3)', 'Timeline Generation Cache', 'User Graph DB', 'Explore / Search ElasticSearch Cluster']
  },
  {
    id: 22,
    title: 'Design TikTok',
    type: 'HLD',
    companies: ['ByteDance', 'Meta', 'YouTube', 'Snapchat', 'Instagram', 'Kuaishou'],
    articleUrl: 'https://www.geeksforgeeks.org/system-design-tiktok/',
    youtubeUrl: 'https://www.youtube.com/results?search_query=design+tiktok+system+design',
    overview: 'Ultra-personalized short-video platform serving endless video streams via multi-tier edge caching and sub-second recommendation scoring models.',
    keyComponents: ['Monolith-to-Microservices Recommendation Engine', 'Short-Video Edge Transcoder', 'Real-Time Engagement Stream', 'Low-Latency CDN Storage', 'User Preference Vector Store']
  },

  // LLD (23 to 32)
  {
    id: 23,
    title: 'Design Google Docs (Collaborative Editor)',
    type: 'LLD',
    companies: ['Google', 'Atlassian', 'Microsoft', 'Notion', 'Figma', 'Slack'],
    articleUrl: 'https://www.geeksforgeeks.org/design-google-docs-low-level-design/',
    youtubeUrl: 'https://www.youtube.com/results?search_query=google+docs+low+level+design+lld',
    overview: 'Low-level class design of a collaborative text editor using the Command Pattern, Memento Pattern, and Operational Transformation character offsets.',
    keyComponents: ['Document Class & Operation Interface', 'InsertOperation / DeleteOperation', 'HistoryManager (Undo/Redo Command Stack)', 'TextBuffer (Piece Table / Rope Data Structure)', 'UserSession Manager']
  },
  {
    id: 24,
    title: 'Design Food Delivery App (Zomato / Swiggy)',
    type: 'LLD',
    companies: ['Zomato', 'Swiggy', 'DoorDash', 'UberEats', 'Flipkart', 'Deliveroo', 'Grab'],
    articleUrl: 'https://www.geeksforgeeks.org/design-swiggy-zomato-low-level-design/',
    youtubeUrl: 'https://www.youtube.com/results?search_query=swiggy+zomato+low+level+design+lld',
    overview: 'Object-oriented architecture using Strategy Pattern for delivery partner assignment, State Pattern for order lifecycle, and Observer Pattern for tracking notifications.',
    keyComponents: ['Order Class with OrderState Machine', 'DeliveryMatchingStrategy Interface', 'Restaurant & MenuItem Domain Models', 'PaymentStrategy Interface', 'CartManager & PriceCalculator']
  },
  {
    id: 25,
    title: 'Design Notification Engine',
    type: 'LLD',
    companies: ['Amazon', 'Flipkart', 'Uber', 'Zomato', 'Paytm', 'Meta', 'Netflix', 'Slack'],
    articleUrl: 'https://www.geeksforgeeks.org/design-notification-service-low-level-design/',
    youtubeUrl: 'https://www.youtube.com/results?search_query=notification+service+low+level+design+lld',
    overview: 'Extensible notification dispatcher leveraging Factory Pattern for channel creation (Email, SMS, Push, In-App) and Decorator Pattern for templating and rate-limiting.',
    keyComponents: ['NotificationChannel Interface', 'EmailNotification / SMSNotification / PushNotification', 'NotificationDispatcher & PriorityQueue', 'TemplateEngine Decorator', 'UserPreferenceStore']
  },
  {
    id: 26,
    title: 'Design Music Streaming Service (Spotify)',
    type: 'LLD',
    companies: ['Spotify', 'Amazon', 'Apple', 'Gaana', 'JioSaavn', 'SoundCloud', 'YouTube Music'],
    articleUrl: 'https://www.geeksforgeeks.org/design-spotify-low-level-design/',
    youtubeUrl: 'https://www.youtube.com/results?search_query=spotify+low+level+design+lld',
    overview: 'Object-oriented playback system using State Pattern for player playback states (Playing, Paused, Stopped), and Iterator Pattern for sequential and shuffle playlist traversal.',
    keyComponents: ['MusicPlayer with PlayerState', 'Playlist & Song Models', 'PlaybackStrategy (Repeat, Shuffle, Linear)', 'LibraryManager', 'AudioStreamer Interface']
  },
  {
    id: 27,
    title: 'Design Payment Gateway System',
    type: 'LLD',
    companies: ['Razorpay', 'Stripe', 'Paytm', 'PhonePe', 'PayPal', 'Square', 'Adyen', 'Visa'],
    articleUrl: 'https://www.geeksforgeeks.org/design-payment-gateway-low-level-design/',
    youtubeUrl: 'https://www.youtube.com/results?search_query=payment+gateway+low+level+design+lld',
    overview: 'Robust financial transaction framework utilizing Strategy Pattern for multi-bank routing, Idempotency Keys to avoid double charges, and State Pattern for transaction status.',
    keyComponents: ['PaymentRouter with RoutingStrategy', 'BankAdapter Interface (HDFC, ICICI, Stripe)', 'IdempotencyManager', 'TransactionRecord with TransactionState', 'WebhookNotifier']
  },
  {
    id: 28,
    title: 'Design Quick Commerce App (Zepto / Blinkit)',
    type: 'LLD',
    companies: ['Zepto', 'Blinkit', 'Swiggy Instamart', 'Flipkart', 'Dunzo', 'BigBasket', 'Amazon Fresh'],
    articleUrl: 'https://www.geeksforgeeks.org/system-design-blinkit-a-quick-commerce-application/',
    youtubeUrl: 'https://www.youtube.com/results?search_query=zepto+blinkit+low+level+design+lld',
    overview: 'Dark-store hyperlocal fulfillment engine with real-time stock locking, distance-based picker routing, and SLA tracking state machine.',
    keyComponents: ['DarkStore InventoryManager', 'StockReservationLock', 'PickerRoutingStrategy', 'DeliveryPartnerAllocator', 'OrderSLAController']
  },
  {
    id: 29,
    title: 'Design Dating App (Tinder)',
    type: 'LLD',
    companies: ['Match Group', 'Bumble', 'Uber', 'Meta', 'Hinge', 'OkCupid'],
    articleUrl: 'https://www.geeksforgeeks.org/system-design-tinder-a-dating-application/',
    youtubeUrl: 'https://www.youtube.com/results?search_query=tinder+low+level+design+lld',
    overview: 'Class structure for profile card deck generation, swipe action handlers (Like, Pass, SuperLike) using Command Pattern, and mutual match notifier with Observer Pattern.',
    keyComponents: ['User Profile with Location & Preferences', 'SwipeCommand & SwipeHandler', 'MatchEngine & MatchObserver', 'FeedGeneratorStrategy', 'ConversationSession']
  },
  {
    id: 30,
    title: 'Design Tic Tac Toe Game',
    type: 'LLD',
    companies: ['Amazon', 'Microsoft', 'Google', 'Atlassian', 'Flipkart', 'Dream11'],
    articleUrl: 'https://www.geeksforgeeks.org/design-tic-tac-toe-game/',
    youtubeUrl: 'https://www.youtube.com/results?search_query=tic+tac+toe+low+level+design+lld',
    overview: 'Clean N x N board game architecture with Piece types (X, O), Player models, move validation, and constant time O(1) winner verification.',
    keyComponents: ['Board Class (N x N Matrix)', 'Player Class & PlayingPiece', 'GameController & Move Validator', 'WinningStrategy Interface', 'GameHistory Undo Stack']
  },
  {
    id: 31,
    title: 'Design Snake and Ladder Game',
    type: 'LLD',
    companies: ['Amazon', 'Flipkart', 'Swiggy', 'PhonePe', 'MakeMyTrip', 'Dream11', 'MPL'],
    articleUrl: 'https://www.geeksforgeeks.org/design-snake-and-ladder-game/',
    youtubeUrl: 'https://www.youtube.com/results?search_query=snake+and+ladder+low+level+design+lld',
    overview: 'Turn-based multiplayer board game using Strategy Pattern for Dice rolls, Cell models with Jumper inheritance (Snakes, Ladders), and cyclic player turns queue.',
    keyComponents: ['Board with Array of Cells', 'Jumper Class (Snake & Ladder)', 'Dice with RollStrategy', 'PlayerQueue for Turns', 'GameRunner Controller']
  },
  {
    id: 32,
    title: 'Design Chess Game',
    type: 'LLD',
    companies: ['Amazon', 'Microsoft', 'Uber', 'Google', 'Atlassian', 'Dream11', 'Chess.com'],
    articleUrl: 'https://www.geeksforgeeks.org/design-a-chess-game/',
    youtubeUrl: 'https://www.youtube.com/results?search_query=chess+game+low+level+design+lld',
    overview: 'Complete OOP design of chess board with polymorphic Piece classes (King, Queen, Rook, Bishop, Knight, Pawn), Move validators, castling, checkmate and stalemate detection.',
    keyComponents: ['Board with 8x8 Spot Matrix', 'Piece Abstract Class & Specialized Pieces', 'Move Class (StartSpot, EndSpot, PieceMoved, PieceKilled)', 'GameController & TurnManager', 'CheckmateDetector']
  }
];
