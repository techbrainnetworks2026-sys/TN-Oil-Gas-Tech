export const SERVICES = [
  { id: 1, title: "Exploration & Production Optimization", icon: "🔍" },
  { id: 2, title: "Pipeline Monitoring & Integrity Solutions", icon: "🚧" },
  { id: 3, title: "Asset Performance Management", icon: "📊" },
  { id: 4, title: "Digital Transformation for Oil & Gas", icon: "📡" },
  { id: 5, title: "Predictive Maintenance Solutions", icon: "🛠️" },
  { id: 6, title: "Environmental Compliance & Monitoring", icon: "🌲" },
  { id: 7, title: "Real-time Data Analytics", icon: "📈" },
];

export const CAREERS = [
  { id: 1, title: "Software Development", description: "Build industrial-grade SaaS platforms for energy sectors." },
  { id: 2, title: "Data Science & AI", description: "Develop predictive models for reservoir and asset optimization." },
  { id: 3, title: "Oil & Gas Engineering", description: "Design next-gen infrastructure for extraction and refining." },
  { id: 4, title: "Field Operations", description: "Deploy technologies directly at the site of production." },
  { id: 5, title: "Project Management", description: "Lead complex digital transformation initiatives." },
];

export const OFFICES = [
  {
    region: "India",
    address: "6/12 Papa Vaikal Street, Ayyampettai, Papanasam, Thanjavur, Tamil Nadu, India",
    email: "contact@techbrainnetworks.com"
  },
  {
    region: "United Kingdom",
    address: "71-75 Shelton Street, Covent Garden, London, WC2H 9JQ, United Kingdom",
    email: "contact@techbrainnetworks.com"
  }
];

const createRoadmap = (nearTerm, midTerm, longTerm) => [
  { phase: "2026-2030", items: nearTerm },
  { phase: "2031-2045", items: midTerm },
  { phase: "2046-2076", items: longTerm }
];

const createDefaultFeatures = (product) => [
  {
    title: "Unified Operations View",
    desc: `Combines live field, facility, and enterprise data for ${product.name.toLowerCase()}.`
  },
  {
    title: "Intelligent Workflow Automation",
    desc: "Automates alerts, approvals, and decision support using analytics and business rules."
  },
  {
    title: "Executive Reporting",
    desc: "Delivers KPI dashboards, compliance summaries, and performance trends for leadership teams."
  }
];

const enrichProduct = (product) => ({
  ...product,
  about:
    product.about ??
    `${product.introduction} It gives oil and gas teams a clear digital foundation for performance, safety, and long-term growth.`,
  goals:
    product.goals ?? [
      `Improve visibility, speed, and control for ${product.name.toLowerCase()}.`,
      "Reduce manual effort, unplanned downtime, and operational risk with data-driven workflows.",
      "Support scalable digital transformation across upstream, midstream, and downstream operations."
    ],
  scope:
    product.scope ?? [
      "Planning, monitoring, and optimization workflows",
      "Cloud dashboards, secure reporting, and mobile access",
      "Integration with plant, field, and enterprise data sources"
    ],
  features: product.features?.length ? product.features : createDefaultFeatures(product),
  layers:
    product.layers?.length
      ? product.layers
      : [
          {
            name: "Data Layer",
            desc: "Collects sensor, historian, and business system data in one connected model."
          },
          {
            name: "Analytics Layer",
            desc: "Applies rules, AI, and forecasting logic to identify issues and opportunities."
          },
          {
            name: "Action Layer",
            desc: "Presents dashboards, alerts, and workflows that guide faster decisions."
          }
        ],
  benefits:
    product.benefits?.length
      ? product.benefits
      : [
          {
            title: "Higher Efficiency",
            desc: `Improves planning and execution quality for ${product.name.toLowerCase()}.`
          },
          {
            title: "Lower Risk",
            desc: "Supports safer operations, stronger compliance, and more consistent business outcomes."
          },
          {
            title: "Better Long-Term Planning",
            desc: "Creates a reliable digital platform for future growth over the next 50 years."
          }
        ],
  integrations:
    product.integrations?.length ? product.integrations : ["SCADA", "SAP / ERP", "Azure / AWS Cloud"],
  roadmap:
    product.roadmap?.length
      ? product.roadmap
      : createRoadmap(
          [
            { title: "Smart Automation", desc: "More connected workflows and faster decision support." },
            { title: "Edge Connectivity", desc: "Low-latency processing at wells, plants, and remote assets." }
          ],
          [
            { title: "Autonomous Operations", desc: "AI agents assist engineers with diagnostics, planning, and optimization." },
            { title: "Digital Twin Expansion", desc: "Operational models simulate performance and risk before action is taken." }
          ],
          [
            { title: "Self-Optimizing Energy Systems", desc: "Highly adaptive platforms balance safety, cost, output, and emissions in real time." },
            { title: "Net-Zero Intelligence", desc: "Sustainability and profitability are optimized together across the full energy value chain." }
          ]
        ),
  futurePrediction:
    product.futurePrediction?.length
      ? product.futurePrediction
      : [
          {
            period: "2035",
            desc: `${product.name} will use AI copilots for faster daily decisions and earlier warning signals.`
          },
          {
            period: "2050",
            desc: "Autonomous workflows and digital twins will manage most optimization tasks with minimal manual intervention."
          },
          {
            period: "2076",
            desc: "Connected energy ecosystems will predict demand, asset condition, and environmental impact decades ahead."
          }
        ]
});

const RAW_PRODUCTS = [
  { 
    id: "exploration-production",
    name: "Exploration and Production Optimization Software", 
    image: "🔍",
    introduction: "Our Exploration and Production Optimization Software is a next-generation digital solution designed to transform operations in the oil and gas industry. It combines advanced technologies such as Artificial Intelligence (AI), Machine Learning (ML), Big Data Analytics, and IoT (Internet of Things) to improve operational efficiency, reduce costs, and maximize hydrocarbon recovery.",
    features: [
      { title: "Advanced Reservoir Modeling", desc: "Uses high-resolution geological and simulation models to represent subsurface reservoirs." },
      { title: "Real-Time Production Monitoring", desc: "Provides continuous tracking of production data from wells, pipelines, and facilities." },
      { title: "Predictive Analytics for Asset Optimization", desc: "Uses machine learning algorithms to predict failures and optimize operations." },
      { title: "Integrated Drilling and Production Planning", desc: "Combines drilling schedules with production strategies in a unified system." },
      { title: "Dynamic Well Control Systems", desc: "Automates well operations using intelligent control mechanisms." }
    ],
    layers: [
      { name: "Data Collection Layer", desc: "Collects data from sensors and IoT devices from wells and rigs." },
      { name: "Intelligence Layer", desc: "Applies AI/ML models for predictions and optimization while performing simulations." },
      { name: "Application Layer", desc: "Displays insights through high-end dashboards and reports." }
    ],
    benefits: [
      { title: "Increased Reservoir Recovery", desc: "Advanced simulations ensure maximum extraction of resources." },
      { title: "Cost Reduction", desc: "Optimized drilling, maintenance, and operations reduce expenses." }
    ],
    industries: ["Exploration Companies", "Oilfield Service Providers", "Drilling Contractors"],
    integrations: ["SCADA systems", "SAP ERP", "Azure Cloud"],
    roadmap: [
      { phase: "5-Year", items: [{ title: "Digital Twin Tech", desc: "Virtual oilfield mirrors" }, { title: "Edge Computing", desc: "Real-time node processing" }] },
      { phase: "25-Year", items: [{ title: "Cognitive Oilfield", desc: "Self-learning energy logic" }] },
      { phase: "50-Year", items: [{ title: "Infinite Energy Ecosystem", desc: "End-to-end autonomous energy production" }] }
    ]
  },
  { 
    id: "pipeline-integrity",
    name: "Pipeline Integrity Management Systems (PIMS)", 
    image: "🚧",
    introduction: "Advanced digital solution engineered to ensure the maximum safety, reliability, and efficiency of global oil and gas pipeline infrastructure using AI and IoT sensor arrays.",
    features: [
      { title: "Real-Time Leak Detection", desc: "Instant detection of pressure anomalies and acoustic leak signatures." },
      { title: "Threat Detection", desc: "Identifies corrosion, cracks, and third-party interference across the network." },
      { title: "Compliance Automator", desc: "Ensures 100% adherence to API and global environmental standards." }
    ],
    layers: [
      { name: "Acquisition Layer", desc: "SCADA and IoT fiber-optic acoustic sensing." },
      { name: "Validation Layer", desc: "Edge-based anomaly filtration and signal cleaning." }
    ],
    benefits: [
       { title: "Zero Spill Mission", desc: "Prevents catastrophic environmental impact through rapid isolation." },
       { title: "Extended Lifespan", desc: "Predictive corrosion management adds 15+ years to piping." }
    ],
    industries: ["Pipeline Operators", "Transportation Hubs", "Regulatory Agencies"],
    roadmap: [
      { phase: "5-Year", items: [{ title: "Drone-IA Inspection", desc: "Automated aerial threat detection" }] },
      { phase: "50-Year", items: [{ title: "Self-Healing Payouts", desc: "Nanotech-driven material repair systems" }] }
    ]
  },
  { 
    id: "asset-performance",
    name: "Asset Performance Management Solutions", 
    image: "📊",
    introduction: "Strategic enterprise platform designed to maximize mechanical integrity and reliability across complex industrial asset hierarchies.",
    features: [
      { title: "Health Indexing", desc: "Real-time scoring of asset vitality using vibration and thermal data." },
      { title: "Reliability-Centered Maintenance", desc: "Dynamic schedule optimization based on real-world criticality." }
    ],
    layers: [
      { name: "Monitoring Layer", desc: "Distributed wireless sensor network integration." },
      { name: "Logic Layer", desc: "Monte-Carlo simulation and failure mode analysis." }
    ],
    benefits: [
       { title: "OPEX Reduction", desc: "Cuts maintenance spend by 30% through predictive avoidance." },
       { title: "Uptime Optimization", desc: "Achieves 99.9% availability for critical production nodes." }
    ],
    industries: ["Refineries", "Petrochemical Plants", "Offshore Rigs"],
    roadmap: [
      { phase: "10-Year", items: [{ title: "Autonomous Repair Hubs", desc: "Robotic maintenance units for remote rigs" }] },
      { phase: "50-Year", items: [{ title: "Cognitive Reliability", desc: "Zero-failure infrastructure logic" }] }
    ]
  },
  { 
    id: "reservoir-simulation",
    name: "Reservoir Simulation and Modeling Software", 
    image: "📊",
    introduction: "High-fidelity digital twin simulation for subsurface fluid dynamics and pressure forecasting.",
    features: [
      { title: "4D Seismic Integration", desc: "Visualizing reservoir evolution over time with sub-meter accuracy." },
      { title: "Flow Simulation", desc: "High-performance computing for multi-phase flow dynamics." }
    ],
    industries: ["Geological Firms", "E&P Research Nodes"],
    roadmap: [
      { phase: "5-Year", items: [{ title: "Quantum Reservoir Logic", desc: "Sub-atomic level flow simulations" }] }
    ]
  },
  { id: "drilling-automation", name: "Drilling Automation and Control Systems", image: "⚙️", introduction: "Robotic control systems for precision drilling and rig-floor automation.", features: [{title: "Autonomous Directional Drilling", desc: "AI-guided trajectories for complex lateral wells."}], industries: ["Rig Operators", "Drilling Contractors"], roadmap: [{phase: "25-Year", items: [{title: "Human-Free Rigs", desc: "100% autonomous remote drilling operations"}]}] },
  { id: "digital-twin", name: "Digital Twin Technology for Oil and Gas Operations", image: "🏙️", introduction: "Real-time virtual mirrors for entire industrial facilities, from intake to export.", features: [{title: "Mirror Monitoring", desc: "Live operational playback of facility events."}], industries: ["Refineries", "Export Terminals"] },
  { id: "production-planning", name: "Production Planning and Scheduling Software", image: "📅", introduction: "Intelligent logistics and production sequence optimization for multi-well pads.", features: [{title: "Bottleneck Analysis", desc: "AI identification of flow constraints."}], industries: ["Operations Managers", "Logistics Teams"] },
  { id: "well-monitoring", name: "Well Monitoring and Control Systems", image: "📡", introduction: "Real-time surveillance and remote manipulation of remote wellhead parameters.", features: [{title: "Remote Valve Control", desc: "Secure satellite-linked actuator management."}], industries: ["Well Service Teams", "Remote Ops Centers"] },
  { id: "subsurface-data", name: "Subsurface Data Interpretation and Visualization Tools", image: "🧠", introduction: "Transforming raw seismic data into high-resolution geological insight.", features: [{title: "AI Layer Picking", desc: "Automated identification of subsurface stratigraphic layers."}], industries: ["Geophysicists", "Exploration Leads"] },
  { id: "oilfield-analytics", name: "Real-time Oilfield Data Analytics Platforms", image: "📊", introduction: "Enterprise dashboarding for field-level KPIs and operational transparency.", industries: ["C-Suite Executives", "Field Supervisors"] },
  { id: "lng-simulation", name: "LNG Plant Simulation and Optimization Software", image: "❄️", introduction: "Thermodynamic modeling for liquefaction efficiency and cryo-containment.", industries: ["LNG Terminal Operators", "Thermal Engineers"] },
  { id: "asset-tracking", name: "Oil and Gas Asset Tracking and Maintenance Software", image: "📦", introduction: "Blockchain-certified tracking of mission-critical parts and equipment history.", industries: ["Supply Chain Logistics", "Warehouse Managers"] },
  { id: "environmental-monitoring", name: "Environmental Monitoring and Compliance Solutions", image: "🌲", introduction: "Satellite-integrated methane detection and carbon footprint accountability.", industries: ["ESG Compliance Teams", "Environmental Agencies"] },
  { id: "predictive-maintenance", name: "Predictive Maintenance for Oil and Gas Equipment", image: "🛠️", introduction: "Multi-variate vibration and thermal analysis for rotating equipment health.", industries: ["Maintenance Engineers", "Reliability Leads"] },
  { id: "downstream-supply", name: "Downstream Supply Chain Management Software", image: "🚛", introduction: "Optimizing the distribution of refined products from refinery to retail.", industries: ["Fuel Distributors", "Retail Network Managers"] },
  { id: "refinery-process", name: "Refinery Process Optimization and Planning Tools", image: "🏭", introduction: "Complex thermodynamic yield optimization for crude distillation units.", industries: ["Refinery Process Engineers", "Production Planners"] },
  { id: "trading-risk", name: "Oil and Gas Trading and Risk Management Software", image: "💰", introduction: "Financial modeling for commodity price hedges and logistical risk mitigation.", industries: ["Energy Traders", "Risk Analysis Nodes"] },
  { id: "mobile-apps", name: "Field Operations Mobile Applications", image: "📱", introduction: "Seamless mobile integration for field operators, enabling paperless reporting.", industries: ["Field Technicians", "Safety Inspectors"] },
  { id: "remote-sensing", name: "Remote Sensing for Oil and Gas Exploration", image: "🛰️", introduction: "Satellite-borne hyperspectral imaging for untapped reserve identification.", industries: ["Remote Sensing Specialists", "Frontier Exploration"] },
  { id: "uav-inspection", name: "Unmanned Aerial Vehicles (UAVs) for Oil and Gas Inspection", image: "🚁", introduction: "Automated aerial drone rounds for visual and thermal facility inspection.", industries: ["Safety Teams", "Inspection Contractors"] },
];

export const PRODUCTS = RAW_PRODUCTS.map(enrichProduct);
