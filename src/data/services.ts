import { Service } from '../types';

export const SERVICES: Service[] = [
  {
    id: 'architecture-and-design',
    slug: 'architecture-and-design',
    title: 'Architecture & Design',
    shortDescription:
      'Extensions, renovations and daylight-led layouts shaped around everyday living.',
    intro:
      'Thoughtful design for the way you live. We help you explore ideas for extensions and renovations, creating practical, welcoming spaces that feel at home.',
    body: [
      'Every home works differently. We start with how you use each room and shape clear layouts centred on daylight, calm proportion and honest materials.',
      'Where helpful, we can also include simple 3D visualisation so you can review how a proposal feels before drawings move forward.',
    ],
    focusAreas: [
      'Home extensions and open-plan living spaces',
      'Renovations and internal remodelling',
      'Loft conversion layouts and daylight planning',
    ],
    image: '/images/pexels/pexels-timber-stair-living.jpg',
    imageAlt: 'Bright open-plan living space with floating timber staircase and natural daylight',
    imageCaption: 'Light, proportion and clear connections between everyday living spaces.',
    isDrawing: false,
    gallery: [
      {
        src: '/images/pexels/pexels-garden-residence.jpg',
        alt: 'Contemporary stone and timber residence opening onto landscaped lawn',
        caption: 'Timber pergola and glazed garden frontage',
      },
      {
        src: '/projects/images/elevation-renders-primary.jpg',
        alt: 'Three-storey concept facade elevation study',
        caption: 'Kinetic Screen Facade Study',
        href: '/projects/contemporary-kinetic-screen-facade-study',
      },
      {
        src: '/projects/drawings/elmcroft-dormer-drawing.png',
        alt: 'Proposed rear and side elevations for the Elmcroft loft conversion',
        caption: 'Elmcroft Loft Conversion',
        isDrawing: true,
        href: '/projects/residential-loft-conversion-technical-compliance',
      },
    ],
  },
  {
    id: 'planning-and-permissions',
    slug: 'planning-and-permissions',
    title: 'Planning & Permissions',
    shortDescription:
      'Feasibility guidance, permitted development checks and clear planning applications.',
    intro:
      'Clear guidance for your next step. We help you understand the planning options for your property and prepare the information needed for an application.',
    body: [
      'We review your site context early, check whether permitted development may apply and explain the likely planning route in plain English.',
      'When an application is required, we prepare clear drawings for submission to your local planning authority. Final decisions always rest with the council.',
    ],
    focusAreas: [
      'Initial feasibility review and site context',
      'Permitted development considerations',
      'Preparation and submission of planning applications',
    ],
    image: '/projects/drawings/cauldon-planing-layout-drawing.png',
    imageAlt: 'Site layout plan and proposed elevations prepared for planning submission',
    imageCaption: 'Planning site layout and proposed elevations from the ARCHITEX archive.',
    isDrawing: true,
    gallery: [
      {
        src: '/images/pexels/pexels-hillside-stone.jpg',
        alt: 'Stone and glass residential building set carefully into a sloping landscape',
        caption: 'Massing responsive to site context and slope',
      },
      {
        src: '/images/pexels/pexels-floor-plan-desk.jpg',
        alt: 'Architectural floor plan spread out on a studio table',
        caption: 'Clear layouts prepared for local authority review',
      },
      {
        src: '/images/pexels/pexels-curved-modern.jpg',
        alt: 'Contemporary white and dark-framed residential street elevation',
        caption: 'Balanced proportion within neighbouring streetscapes',
      },
    ],
    closingNote:
      'Planning consent depends on local authority policy and site-specific assessment; outcomes cannot be guaranteed.',
  },
  {
    id: 'technical-design',
    slug: 'technical-design',
    title: 'Technical Design',
    shortDescription:
      'Plain-language technical drawings supporting Building Regulations and coordination.',
    intro:
      'Turning ideas into practical drawings. We prepare technical information to support your project’s Building Regulations process and help communicate the design clearly.',
    body: [
      'Once a design is agreed, technical drawings translate the layout into clear visual guidance showing key junctions, materials and statutory references.',
      'Where specialist input is required, we coordinate our drawings with separately appointed consultants so builders and homeowners work from one shared picture.',
    ],
    focusAreas: [
      'Technical drawings supporting Building Regulations submissions',
      'Clear visual communication for builders and homeowners',
      'Coordination with relevant appointed specialists where required',
    ],
    image: '/projects/drawings/elmcroft-dormer-drawing.png',
    imageAlt: 'Proposed elevations and technical Building Regulations drawing sheet for a loft conversion',
    imageCaption: 'Technical drawing sheet from the Elmcroft Loft Conversion archive.',
    isDrawing: true,
    gallery: [
      {
        src: '/images/pexels/pexels-drafting-detail.jpg',
        alt: 'Close-up of architect sketching a building wall junction detail',
        caption: 'Clear construction junction detailing',
      },
      {
        src: '/images/pexels/pexels-cad-screen.jpg',
        alt: 'Technical CAD drafting sheet displayed on studio monitor',
        caption: 'Coordinated technical documentation',
      },
      {
        src: '/images/pexels/pexels-concrete-craft.jpg',
        alt: 'Finishing a fresh concrete ground slab on site',
        caption: 'Practical clarity for site teams',
      },
    ],
    closingNote:
      'Specialist engineering or structural calculations are undertaken by separately appointed consultants where required. Building Control decisions rest with the relevant approving body.',
  },
];
