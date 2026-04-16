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
    image: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?q=80&w=2070",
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
    image: "https://images.unsplash.com/photo-1605647540924-852290f6b0d5?q=80&w=2071",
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
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070",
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
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072",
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
  { id: "drilling-automation", name: "Drilling Automation and Control Systems", image: "data:image/jpeg;base64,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", introduction: "Robotic control systems for precision drilling and rig-floor automation.", features: [{title: "Autonomous Directional Drilling", desc: "AI-guided trajectories for complex lateral wells."}], industries: ["Rig Operators", "Drilling Contractors"], roadmap: [{phase: "25-Year", items: [{title: "Human-Free Rigs", desc: "100% autonomous remote drilling operations"}]}] },
  { id: "digital-twin", name: "Digital Twin Technology for Oil and Gas Operations", image: "data:image/jpeg;base64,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", introduction: "Real-time virtual mirrors for entire industrial facilities, from intake to export.", features: [{title: "Mirror Monitoring", desc: "Live operational playback of facility events."}], industries: ["Refineries", "Export Terminals"] },
  { id: "production-planning", name: "Production Planning and Scheduling Software", image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070", introduction: "Intelligent logistics and production sequence optimization for multi-well pads.", features: [{title: "Bottleneck Analysis", desc: "AI identification of flow constraints."}], industries: ["Operations Managers", "Logistics Teams"] },
  { id: "well-monitoring", name: "Well Monitoring and Control Systems", image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=2070", introduction: "Real-time surveillance and remote manipulation of remote wellhead parameters.", features: [{title: "Remote Valve Control", desc: "Secure satellite-linked actuator management."}], industries: ["Well Service Teams", "Remote Ops Centers"] },
  { id: "subsurface-data", name: "Subsurface Data Interpretation and Visualization Tools", image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2070", introduction: "Transforming raw seismic data into high-resolution geological insight.", features: [{title: "AI Layer Picking", desc: "Automated identification of subsurface stratigraphic layers."}], industries: ["Geophysicists", "Exploration Leads"] },
  { id: "oilfield-analytics", name: "Real-time Oilfield Data Analytics Platforms", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2070", introduction: "Enterprise dashboarding for field-level KPIs and operational transparency.", industries: ["C-Suite Executives", "Field Supervisors"] },
  { id: "lng-simulation", name: "LNG Plant Simulation and Optimization Software", image: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?auto=format&fit=crop&q=80&w=2070", introduction: "Thermodynamic modeling for liquefaction efficiency and cryo-containment.", industries: ["LNG Terminal Operators", "Thermal Engineers"] },
  { id: "asset-tracking", name: "Oil and Gas Asset Tracking and Maintenance Software", image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070", introduction: "Blockchain-certified tracking of mission-critical parts and equipment history.", industries: ["Supply Chain Logistics", "Warehouse Managers"] },
  { id: "environmental-monitoring", name: "Environmental Monitoring and Compliance Solutions", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070", introduction: "Satellite-integrated methane detection and carbon footprint accountability.", industries: ["ESG Compliance Teams", "Environmental Agencies"] },
  { id: "predictive-maintenance", name: "Predictive Maintenance for Oil and Gas Equipment", image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=2070", introduction: "Multi-variate vibration and thermal analysis for rotating equipment health.", industries: ["Maintenance Engineers", "Reliability Leads"] },
  { id: "downstream-supply", name: "Downstream Supply Chain Management Software", image: "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?q=80&w=2070", introduction: "Optimizing the distribution of refined products from refinery to retail.", industries: ["Fuel Distributors", "Retail Network Managers"] },
  { id: "refinery-process", name: "Refinery Process Optimization and Planning Tools", image: "https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?q=80&w=2070", introduction: "Complex thermodynamic yield optimization for crude distillation units.", industries: ["Refinery Process Engineers", "Production Planners"] },
  { id: "trading-risk", name: "Oil and Gas Trading and Risk Management Software", image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=2070", introduction: "Financial modeling for commodity price hedges and logistical risk mitigation.", industries: ["Energy Traders", "Risk Analysis Nodes"] },
  { id: "mobile-apps", name: "Field Operations Mobile Applications", image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070", introduction: "Seamless mobile integration for field operators, enabling paperless reporting.", industries: ["Field Technicians", "Safety Inspectors"] },
  { id: "remote-sensing", name: "Remote Sensing for Oil and Gas Exploration", image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2072", introduction: "Satellite-borne hyperspectral imaging for untapped reserve identification.", industries: ["Remote Sensing Specialists", "Frontier Exploration"] },
  { id: "uav-inspection", name: "Unmanned Aerial Vehicles (UAVs) for Oil and Gas Inspection", image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=2070", introduction: "Automated aerial drone rounds for visual and thermal facility inspection.", industries: ["Safety Teams", "Inspection Contractors"] },
];

export const PRODUCTS = RAW_PRODUCTS.map(enrichProduct);
