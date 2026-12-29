import { Project } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'residential-loft-conversion-technical-compliance',
    slug: 'residential-loft-conversion-technical-compliance',
    projectNumber: '01',
    title: 'Elmcroft Loft Conversion',
    subtitle: 'Residential dormer conversion and Building Regulations package',
    category: 'Residential',
    location: 'Elmcroft, United Kingdom',
    country: 'United Kingdom',
    year: '2025',
    status: 'Technical Design Package',
    clientType: 'Private Homeowner',
    area: '30 m² loft area',
    image: '/projects/drawings/elmcroft-dormer-drawing.png',
    heroImage: '/projects/drawings/elmcroft-dormer-drawing.png',
    heroType: 'vector-drawing',
    description:
      'Proposed rear and side elevations, construction verge detail and Building Regulations notes for a 30 m² residential loft conversion.',
    brief:
      'Convert existing pitched roof space into habitable accommodation supported by a clear set of Building Regulations drawings.',
    challenge:
      'Working within the constraints of an existing residential roof pitch meant resolving headroom, dormer massing and weatherproof flat-roof verge junctions on a single legible drawing sheet so both homeowners and builders could read every requirement clearly.',
    approach:
      'Elevations, flat roof verge junction detailing and regulatory notes were prepared together on one coherent sheet to support contractor pricing and Building Control review.',
    outcome:
      'A consolidated technical drawing package documenting proposed rear and side elevations, roof-edge construction detailing and statutory reference notes ready for Building Control review and builder tender coordination.',
    keyHighlights: [
      { label: 'Floor area', value: '30 m²' },
      { label: 'Drawing sheets', value: '1 PDF' },
      { label: 'Package stage', value: 'Technical' },
      { label: 'Year', value: '2025' },
    ],
    materialsAndSystems: [
      'Dormer roof framing and insulated flat-roof build-up',
      'Lead/weathered flat-roof verge junction detailing',
      'Roofline glazing aligned to existing residential elevations',
      'Internal fire-safety and thermal note references for Building Control',
    ],
    timelineOrStages: [
      {
        stage: '01 · Measured Review',
        summary: 'Existing roof profile, ceiling heights and flank wall boundaries documented.',
      },
      {
        stage: '02 · Elevation Composition',
        summary: 'Proposed rear dormer and side elevation geometry aligned with neighbouring proportions.',
      },
      {
        stage: '03 · Technical Detailing',
        summary: 'Flat-roof verge junction section and concise Building Regulations notes compiled onto sheet LC-01.',
      },
    ],
    factsMatrix: {
      Type: 'Residential Loft Conversion',
      Location: 'Elmcroft, United Kingdom',
      Area: '30 m² loft area',
      Scope: 'Proposed elevations, 1:10 verge detail, Building Regulations notes',
      Status: 'Technical Design Package',
    },
    pdfDocuments: [
      {
        title: 'Elmcroft Dormer Drawing Sheet',
        filename: 'ElmCroft Domer.pdf',
        url: '/projects/documents/elmcroft-dormer.pdf',
        size: '200 KB',
        description: 'Proposed rear and side elevations, 1:10 flat roof verge detail and Building Regulations notes.',
      },
    ],
    specifications: {
      area: '30 m² loft area',
      servicesProvided: [
        'Residential loft design',
        'Proposed elevation drawings',
        'Building Regulations documentation',
      ],
    },
    gallery: [
      {
        source: '/projects/drawings/elmcroft-dormer-drawing.png',
        caption: 'Proposed rear and side elevations with 1:10 flat roof verge detail and Building Regulations notes.',
        type: 'vector-drawing',
      },
    ],
    drawings: [
      {
        id: 'dwg-lc-01',
        drawingNumber: 'LC-01',
        title: 'Proposed Elevations and Flat Roof Verge Detail',
        scale: '1:100 / 1:10',
        fileSource: 'ElmCroft Domer.pdf',
        downloadUrl: '/projects/documents/elmcroft-dormer.pdf',
        type: 'Detail',
        image: '/projects/drawings/elmcroft-dormer-drawing.png',
        description: 'Proposed rear dormer elevation, side elevation, flat roof verge detail and Building Regulations notes.',
      },
    ],
    featured: true,
    latest: true,
  },
  {
    id: 'contemporary-kinetic-screen-facade-study',
    slug: 'contemporary-kinetic-screen-facade-study',
    projectNumber: '02',
    title: 'Kinetic Screen Facade Study',
    subtitle: 'Three-storey concept elevation and shading study',
    category: 'Facade Study',
    location: 'Concept Study, United Kingdom',
    country: 'United Kingdom',
    year: '2025',
    status: 'Concept Study',
    clientType: 'Concept Design',
    image: '/projects/images/elevation-renders-primary.jpg',
    heroImage: '/projects/images/elevation-renders-primary.jpg',
    heroType: 'render',
    description:
      'A 1:100 elevation study exploring textured mineral plaster, vertically fluted cladding and angled slate-blue shading fins.',
    brief:
      'Balance natural daylight, privacy and shading across a contemporary three-storey building elevation.',
    challenge:
      'A tall three-storey elevation can easily appear flat or over-glazed. The design challenge was to break down massing into calm proportions while introducing solar shading and acoustic/visual privacy.',
    approach:
      'Contrasts a calm mineral-rendered block with a fluted vertical wing accented by sculpted blue louver panels and horizontal shading bands across the secondary elevation.',
    outcome:
      'A pair of orthographic 1:100 concept elevations demonstrating how restrained material contrasts and repeating louvers control daylight and give a three-storey envelope a composed street presence.',
    keyHighlights: [
      { label: 'Storeys', value: '3 Levels' },
      { label: 'Elevation scale', value: '1:100' },
      { label: 'Views studied', value: '2 Elevations' },
      { label: 'Year', value: '2025' },
    ],
    materialsAndSystems: [
      'Textured pale mineral render facade finish',
      'Vertically fluted cladding panels for shadow depth',
      'Angled slate-blue shading fins / louver blades',
      'Continuous horizontal window-head sun bands',
    ],
    timelineOrStages: [
      {
        stage: '01 · Massing & Proportion',
        summary: 'Primary three-storey volume divided into two balanced material bays.',
      },
      {
        stage: '02 · Shading Rhythm',
        summary: 'Vertical fins and horizontal louver bands arranged to modulate daylight and privacy.',
      },
      {
        stage: '03 · Elevation Presentation',
        summary: 'Primary and secondary orthographic renders issued for concept review.',
      },
    ],
    factsMatrix: {
      Type: 'Facade Design Study',
      Scale: '1:100 orthographic elevation',
      Storeys: 'Three storeys',
      Scope: 'Concept massing, material palette and elevation drawings',
      Status: 'Concept Study',
    },
    specifications: {
      servicesProvided: [
        'Facade concept design',
        'Shading and daylight study',
        'Orthographic elevation presentation',
      ],
    },
    gallery: [
      {
        source: '/projects/images/elevation-renders-primary.jpg',
        caption: 'Primary 1:100 elevation showing mineral facade, fluted cladding and blue shading screen.',
        type: 'render',
      },
      {
        source: '/projects/images/elevation-renders-secondary.jpg',
        caption: 'Secondary 1:100 elevation showing continuous horizontal louver bands.',
        type: 'render',
      },
    ],
    drawings: [
      {
        id: 'dwg-fs-01',
        drawingNumber: 'FS-01',
        title: 'Primary Elevation at 1:100',
        scale: '1:100',
        type: 'Elevation',
        image: '/projects/images/elevation-renders-primary.jpg',
        description: 'Primary elevation contrasting mineral-rendered masonry, vertical fluting and angled shading blades.',
      },
      {
        id: 'dwg-fs-02',
        drawingNumber: 'FS-02',
        title: 'Secondary Elevation at 1:100',
        scale: '1:100',
        type: 'Elevation',
        image: '/projects/images/elevation-renders-secondary.jpg',
        description: 'Secondary elevation illustrating louver rhythm and window composition.',
      },
    ],
    featured: true,
    latest: true,
  },
  {
    id: 'canopy-pavilion-civic-landscape',
    slug: 'canopy-pavilion-civic-landscape',
    projectNumber: '03',
    title: 'Canopy Pavilion & Civic Landscape',
    subtitle: 'Public realm concept with shaded timber colonnade',
    category: 'Civic & Landscape',
    location: 'Gulf Region',
    country: 'Middle East',
    year: '2025',
    status: 'Concept Design',
    clientType: 'Public Realm Study',
    image: '/projects/images/aaiqa-render-interior.png',
    heroImage: '/projects/images/aaiqa-render-interior.png',
    heroType: 'render',
    description:
      'A public park concept centred around a curved shade canopy, circular timber colonnade, hedge-lined promenade and visitor parking.',
    brief:
      'Create shaded, accessible outdoor gathering space within an open site, connecting arrival parking to calm landscaped lawns.',
    challenge:
      'Designing comfortable public gathering space in a sunny climate requires generous continuous overhead shade, legible arrival routes from vehicle parking and cool planted edges that soften the open ground plane.',
    approach:
      'Organised along a clear axial walkway leading from the parking court toward a sheltered pavilion framed by vertical timber columns and curved overhead canopy geometry.',
    outcome:
      'Three coordinated concept perspectives documenting aerial site zoning, pedestrian approach along the hedge-lined promenade and the sheltered circular colonnade gathering space.',
    keyHighlights: [
      { label: 'Typology', value: 'Public Realm' },
      { label: 'Key views', value: '3 Renders' },
      { label: 'Focus', value: 'Shade & Flow' },
      { label: 'Year', value: '2025' },
    ],
    materialsAndSystems: [
      'Circular ring of vertical timber columns supporting a curved roof canopy',
      'Hedge-lined pedestrian promenade framing the central axis',
      'Landscaped perimeter lawns separating parking from gathering space',
      'Light-toned outdoor paving reducing visual glare',
    ],
    timelineOrStages: [
      {
        stage: '01 · Site Zoning',
        summary: 'Separated visitor arrival parking, lawned buffers and central pavilion heart.',
      },
      {
        stage: '02 · Pavilion Form',
        summary: 'Shaped a circular timber colonnade beneath a sweeping shade canopy.',
      },
      {
        stage: '03 · Spatial Visuals',
        summary: 'Prepared aerial, promenade approach and sheltered colonnade views for concept review.',
      },
    ],
    factsMatrix: {
      Type: 'Public Park and Shade Pavilion',
      Location: 'Gulf Region',
      Scope: 'Concept layout, pavilion form and landscape zoning',
      Status: 'Concept Design',
    },
    specifications: {
      servicesProvided: [
        'Landscape zoning concept',
        'Pavilion massing design',
        'Circulation and arrival planning',
      ],
    },
    gallery: [
      {
        source: '/projects/images/aaiqa-render-interior.png',
        caption: 'Aerial overview showing the parking court, landscaped lawns and curved canopy pavilion.',
        type: 'render',
      },
      {
        source: '/projects/images/aaiqa-render-promenade.png',
        caption: 'Approach along the hedge-lined pedestrian promenade toward the pavilion.',
        type: 'render',
      },
      {
        source: '/projects/images/aaiqa-render-aerial.png',
        caption: 'View beneath the canopy showing the circular ring of timber columns.',
        type: 'render',
      },
    ],
    drawings: [],
    featured: true,
    latest: true,
  },
  {
    id: 'coombe-fields-33kv-substation-switch-house',
    slug: 'coombe-fields-33kv-substation-switch-house',
    projectNumber: '04',
    title: 'Coombe Fields Substation & Switch House',
    subtitle: 'Planning and technical drawing package in Staffordshire',
    category: 'Infrastructure',
    location: 'Cauldon Lowe, Staffordshire',
    country: 'United Kingdom',
    year: '2025',
    status: 'Planning & Technical Package',
    clientType: 'Utility Infrastructure',
    area: '97.2 m² switch house',
    image: '/projects/drawings/cauldon-planing-layout-drawing.png',
    heroImage: '/projects/drawings/cauldon-planing-layout-drawing.png',
    heroType: 'vector-drawing',
    description:
      'Site layouts, elevations, foundation details and access road drawings for a masonry switch house and compound in Staffordshire.',
    brief:
      'Prepare coordinated planning and technical drawings covering site layout, building elevations, sub-floor drainage and site access.',
    challenge:
      'Utility infrastructure projects require clear alignment across multiple disciplines: compound boundaries, masonry building proportions, below-ground duct routes and heavy-vehicle bellmouth access geometry.',
    approach:
      'Six clear drawing packages align architectural elevations with compound boundaries, access geometry and construction notes across both Cauldon Lowe planning submissions and Ansty technical sheets.',
    outcome:
      'A complete archive of six downloadable PDF drawing sets covering planning layouts, elevations, compound boundaries, floor/foundation setting out and access road sections.',
    keyHighlights: [
      { label: 'Footprint', value: '97.2 m²' },
      { label: 'Dimensions', value: '18.0 × 5.4 m' },
      { label: 'PDF drawings', value: '6 Packages' },
      { label: 'Year', value: '2025' },
    ],
    materialsAndSystems: [
      'Masonry switch house envelope with coordinated louver/door openings',
      'Sub-floor service duct and foundation layout drawings',
      'Perimeter compound fencing and boundary elevation setting out',
      'Paved bellmouth road junction and highway access cross-sections',
    ],
    timelineOrStages: [
      {
        stage: '01 · Planning Layouts',
        summary: 'Overall site layout, location plan and proposed elevations prepared for planning review.',
      },
      {
        stage: '02 · Building Sections',
        summary: 'Switch house elevations A–D and cross-sections aligned with internal plant clearances.',
      },
      {
        stage: '03 · Technical & Access',
        summary: 'Foundation setting out, sub-floor ducts and bellmouth access road sections documented.',
      },
    ],
    factsMatrix: {
      Type: 'Infrastructure Building and Compound',
      Location: 'Cauldon Lowe, Staffordshire, UK',
      Footprint: '18.0 m × 5.4 m (97.2 m²)',
      Scope: 'Planning layouts, elevations, foundation and access drawings',
      Status: 'Planning & Technical Package',
    },
    pdfDocuments: [
      {
        title: 'Cauldon Planning Layout',
        filename: 'Cauldon Planing Layout.pdf',
        url: '/projects/documents/cauldon-planing-layout.pdf',
        size: '461 KB',
        description: 'Overall site layout and proposed elevations X and Y.',
      },
      {
        title: 'Cauldon Planning Elevation',
        filename: 'Cauldon Planning Elevation.pdf',
        url: '/projects/documents/cauldon-planning-elevation.pdf',
        size: '157 KB',
        description: 'Proposed front, rear and side elevations with location plan.',
      },
      {
        title: 'Ansty Layout',
        filename: 'Ansty Layout.pdf',
        url: '/projects/documents/ansty-layout.pdf',
        size: '320 KB',
        description: 'Compound site plan and boundary elevations.',
      },
      {
        title: 'Ansty Building',
        filename: 'Ansty Building.pdf',
        url: '/projects/documents/ansty-building.pdf',
        size: '255 KB',
        description: 'Switch house elevations and cross-sections.',
      },
      {
        title: 'Ansty Construction',
        filename: 'Ansty Construction.pdf',
        url: '/projects/documents/ansty-construction.pdf',
        size: '608 KB',
        description: 'Floor plan, foundation plan and sub-floor duct details.',
      },
      {
        title: 'Ansty Access Road',
        filename: 'Ansty Access Road.pdf',
        url: '/projects/documents/ansty-access-road.pdf',
        size: '255 KB',
        description: 'Road bellmouth junction layout and pavement sections.',
      },
    ],
    specifications: {
      area: '18.0 m × 5.4 m footprint',
      servicesProvided: [
        'Planning layout and elevation drawings',
        'Technical construction documentation',
        'Site layout and access road drawings',
      ],
    },
    gallery: [
      {
        source: '/projects/drawings/cauldon-planing-layout-drawing.png',
        caption: 'Overall site plan and proposed elevations X and Y.',
        type: 'vector-drawing',
      },
      {
        source: '/projects/drawings/cauldon-planning-elevation-drawing.png',
        caption: 'Switch house planning elevations and location plan.',
        type: 'vector-drawing',
      },
      {
        source: '/projects/drawings/ansty-layout-drawing.png',
        caption: 'Compound site layout and boundary elevations.',
        type: 'vector-drawing',
      },
      {
        source: '/projects/drawings/ansty-building-drawing.png',
        caption: 'Building elevations A–D and cross-sections.',
        type: 'vector-drawing',
      },
      {
        source: '/projects/drawings/ansty-construction-drawing.png',
        caption: 'Floor plan, foundation layout and construction details.',
        type: 'vector-drawing',
      },
      {
        source: '/projects/drawings/ansty-access-road-drawing.png',
        caption: 'Access road bellmouth plan and section details.',
        type: 'vector-drawing',
      },
    ],
    drawings: [
      {
        id: 'dwg-cf-01',
        drawingNumber: 'CF-01',
        title: 'Overall Site Plan and Elevations',
        scale: '1:250 / 1:150',
        fileSource: 'Cauldon Planing Layout.pdf',
        downloadUrl: '/projects/documents/cauldon-planing-layout.pdf',
        type: 'Site Plan',
        image: '/projects/drawings/cauldon-planing-layout-drawing.png',
        description: 'Overall site plan with proposed elevations X and Y.',
      },
      {
        id: 'dwg-cf-02',
        drawingNumber: 'CF-02',
        title: 'Planning Elevations and Location Plan',
        scale: '1:100 / 1:2500',
        fileSource: 'Cauldon Planning Elevation.pdf',
        downloadUrl: '/projects/documents/cauldon-planning-elevation.pdf',
        type: 'Elevation',
        image: '/projects/drawings/cauldon-planning-elevation-drawing.png',
        description: 'Front, rear and side elevations alongside the site location plan.',
      },
      {
        id: 'dwg-cf-03',
        drawingNumber: 'CF-03',
        title: 'Compound Layout and Boundary Elevations',
        scale: 'Site Layout',
        fileSource: 'Ansty Layout.pdf',
        downloadUrl: '/projects/documents/ansty-layout.pdf',
        type: 'Site Plan',
        image: '/projects/drawings/ansty-layout-drawing.png',
        description: 'General compound arrangement and north, south, east and west elevations.',
      },
      {
        id: 'dwg-cf-04',
        drawingNumber: 'CF-04',
        title: 'Switch House Elevations and Sections',
        scale: '1:50 / 1:100',
        fileSource: 'Ansty Building.pdf',
        downloadUrl: '/projects/documents/ansty-building.pdf',
        type: 'Elevation',
        image: '/projects/drawings/ansty-building-drawing.png',
        description: 'Elevations A–D, floor layout and cross-sections A–A and B–B.',
      },
      {
        id: 'dwg-cf-05',
        drawingNumber: 'CF-05',
        title: 'Foundation and Sub-Floor Details',
        scale: '1:50 / 1:20',
        fileSource: 'Ansty Construction.pdf',
        downloadUrl: '/projects/documents/ansty-construction.pdf',
        type: 'Detail',
        image: '/projects/drawings/ansty-construction-drawing.png',
        description: 'Floor plan, foundation setting out, sections and detail drawings.',
      },
      {
        id: 'dwg-cf-06',
        drawingNumber: 'CF-06',
        title: 'Access Road Bellmouth Details',
        scale: '1:100 / 1:20',
        fileSource: 'Ansty Access Road.pdf',
        downloadUrl: '/projects/documents/ansty-access-road.pdf',
        type: 'Technical Drawing',
        image: '/projects/drawings/ansty-access-road-drawing.png',
        description: 'Bellmouth road junction layout, site area plan and section B–B.',
      },
    ],
    featured: true,
    latest: true,
  },
  {
    id: 'wikihouse-skylark-open-source-study',
    slug: 'wikihouse-skylark-open-source-study',
    projectNumber: '05',
    title: 'WikiHouse Skylark System',
    subtitle: 'Open-source reference study — modular timber housing system (CC BY-SA 4.0)',
    category: 'Open-Source Study',
    location: 'Open-Source System, United Kingdom',
    country: 'United Kingdom',
    year: '2022',
    status: 'Open-Source Reference Study',
    clientType: 'Open Systems Lab (Attribution)',
    area: 'Modular up to 3 storeys',
    isOpenSource: true,
    sourceAttribution: 'Open Systems Lab — WikiHouse Skylark',
    licence: 'Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)',
    sourceUrl: 'https://www.wikihouse.cc/',
    imageDisclaimer:
      'Images shown are illustrative architectural depictions inspired by the open-source timber cassette concept, not photographs of a specific built WikiHouse unit or an ARCHITEX commission.',
    image: '/projects/images/wikihouse-skylark-exterior.jpg',
    heroImage: '/projects/images/wikihouse-skylark-exterior.jpg',
    heroType: 'render',
    description:
      'An open-source, digitally manufactured structural timber system released by Open Systems Lab in the UK. Precision-cut 18 mm wood-panel cassettes assemble into high-insulation, low-carbon homes and extensions up to three storeys.',
    brief:
      'WikiHouse Skylark aims to make low-energy, well-engineered residential structures openly accessible so small builders, homeowners and architects can download standard structural blocks, fabricate locally with CNC cutting and assemble with minimal wet trades.',
    challenge:
      'Conventional small residential builds often face high waste, inconsistent thermal detailing and long assembly times. Designing a universal kit-of-parts requires balancing lightweight manual handling against structural load capacity, fire resistance and airtight thermal continuity.',
    approach:
      'Standardised wall, floor and roof blocks are fabricated from 18 mm structural wood panels (such as spruce plywood or OSB3) using dry-joint bow-tie connectors. Cavities are packed with insulation batts and wrapped with external wood-fibre board to reduce thermal bridging.',
    outcome:
      'As an open-source reference under CC BY-SA 4.0, Skylark demonstrates how modular dry-joint timber architecture can lower embodied carbon, simplify site assembly and allow future disassembly for reuse. Any site-specific UK build still requires local planning consideration and independent structural engineer sign-off.',
    keyHighlights: [
      { label: 'Thermal U-value', value: '0.14 W/m²K' },
      { label: 'Wall block mass', value: '~39 kg' },
      { label: 'Block capacity', value: 'Up to 13 t' },
      { label: 'Embodied carbon', value: '−350 kg/m²' },
    ],
    materialsAndSystems: [
      '18 mm CNC-cut structural plywood or OSB3 interlocking cassettes',
      'Mineral wool or wood-fibre cavity insulation (Skylark 250 blocks)',
      'Exterior wood-fibre sheathing to limit thermal bridging',
      'Dry-joint assembly compatible with screw-pile or level rail foundations',
    ],
    timelineOrStages: [
      {
        stage: '01 · Open System Design',
        summary: 'Standard structural block library published by Open Systems Lab for public download and adaptation.',
      },
      {
        stage: '02 · Local CNC Fabrication',
        summary: 'Sheets nested and cut at regional workshops into numbered wall, floor and roof cassettes.',
      },
      {
        stage: '03 · Rapid Dry Assembly',
        summary: 'Blocks lifted manually into place with minimal heavy plant, ready for airtight membranes and cladding.',
      },
    ],
    factsMatrix: {
      Originator: 'Open Systems Lab (United Kingdom)',
      'Release Year': 'February 2022',
      Licence: 'CC BY-SA 4.0',
      'Building Scale': 'Residential & small buildings up to 3 storeys',
      'Fire Rating': 'Up to REI 90 walls / 60 min floors (lined)',
      'Attribution Note': 'Reference study — not an ARCHITEX commission',
    },
    specifications: {
      area: 'Configurable modular bays',
      servicesProvided: [
        'Open-source systems research reference',
        'Low-carbon timber construction study',
        'Thermal and assembly precedent',
      ],
    },
    gallery: [
      {
        source: '/projects/images/wikihouse-skylark-exterior.jpg',
        caption: 'Illustrative exterior study of a modular birch-ply and dark cedar gabled timber house.',
        type: 'render',
      },
      {
        source: '/projects/images/wikihouse-skylark-interior.jpg',
        caption: 'Illustrative interior study highlighting exposed pale spruce cassette ceilings and natural daylight.',
        type: 'render',
      },
    ],
    drawings: [],
    featured: true,
    latest: false,
  },
  {
    id: 'villa-verde-incremental-housing-study',
    slug: 'villa-verde-incremental-housing-study',
    projectNumber: '06',
    title: 'Villa Verde Incremental Housing',
    subtitle: 'Open-source reference study — adaptable residential frame (ELEMENTAL)',
    category: 'Open-Source Study',
    location: 'Constitución, Chile (Reference)',
    country: 'Chile',
    year: '2016',
    status: 'Open-Source Reference Study',
    clientType: 'ELEMENTAL Open-Source Archive',
    area: '57 m² initial · 85 m² expanded',
    isOpenSource: true,
    sourceAttribution: 'ELEMENTAL (Alejandro Aravena) — The ABC of Incremental Housing',
    licence: 'Publicly released open-source CAD drawings for study and adaptation',
    sourceUrl: 'https://www.elementalchile.cl/',
    imageDisclaimer:
      'Images shown are illustrative architectural depictions inspired by the incremental framed-bay housing principle, not photographs of the Constitución site or an ARCHITEX commission.',
    image: '/projects/images/villa-verde-exterior.jpg',
    heroImage: '/projects/images/villa-verde-exterior.jpg',
    heroType: 'render',
    description:
      'A landmark incremental housing project of 484 homes originally built in Constitución, Chile (2013) and released globally in 2016 by ELEMENTAL as free open-source CAD drawings for public study and adaptation.',
    brief:
      'Deliver well-located, structurally sound family housing on a constrained budget by building the essential, technically complex half of each dwelling first and framing clear room for residents to expand over time.',
    challenge:
      'When public housing budgets cannot cover a full-sized home in a good neighbourhood, conventional developments shrink floor plans permanently or push families far from jobs and amenities. The structural challenge is planning safe, dignified expansion without chaotic ad-hoc extensions.',
    approach:
      'Each two-storey terraced unit is built with a finished core (~57 m²) containing structure, roof, stairs, bathroom and kitchen, paired beside a pre-framed open bay beneath a continuous roofline. Over time households enclose that reserved volume to reach ~85 m² without altering party walls or roofs.',
    outcome:
      'By publishing the drawings as open-source public knowledge, ELEMENTAL created an enduring architectural precedent for phased extensions, compact footprint planning and calm terraced street rhythm—directly relevant to homeowners considering future-proof extensions.',
    keyHighlights: [
      { label: 'Initial unit', value: '~57 m²' },
      { label: 'Expanded unit', value: '~85 m²' },
      { label: 'Total homes', value: '484 Units' },
      { label: 'CAD release', value: '2016' },
    ],
    materialsAndSystems: [
      'Timber-framed upper bays paired with durable ground-floor render volumes',
      'Continuous pitched roof spanning both initial home and future expansion zone',
      'Central wet-core (kitchen, bathroom and plumbing) positioned for straightforward servicing',
      'Cross-ventilated ground-floor living rooms opening directly onto rear patio space',
    ],
    timelineOrStages: [
      {
        stage: '01 · Core Construction (2013)',
        summary: '484 two-storey terraced homes completed with structural frame, roof, stairs and serviced core.',
      },
      {
        stage: '02 · Incremental Growth',
        summary: 'Pre-framed bays enable residents to expand internal living space calmly within a controlled roofline.',
      },
      {
        stage: '03 · Open-Source Release (2016)',
        summary: 'Full reference CAD drawings made freely downloadable under "The ABC of Incremental Housing".',
      },
    ],
    factsMatrix: {
      Originator: 'ELEMENTAL (Alejandro Aravena)',
      Location: 'Constitución, Chile',
      'Built / Released': '2013 completed · 2016 open-source CAD release',
      Units: '484 incremental homes',
      Licence: 'Open-source public CAD download (attribution)',
      'Attribution Note': 'Reference study — not an ARCHITEX commission',
    },
    specifications: {
      area: '57 m² initial expanding to 85 m²',
      servicesProvided: [
        'Open-source housing typology research',
        'Phased extension planning study',
        'Compact terraced layout precedent',
      ],
    },
    gallery: [
      {
        source: '/projects/images/villa-verde-exterior.jpg',
        caption: 'Illustrative street study contrasting enclosed pale-render bays with open-lattice timber frames.',
        type: 'render',
      },
      {
        source: '/projects/images/villa-verde-interior.jpg',
        caption: 'Illustrative interior study of a bright, compact timber-framed living room and planted rear patio.',
        type: 'render',
      },
    ],
    drawings: [],
    featured: true,
    latest: false,
  },
];
