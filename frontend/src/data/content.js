/**
 * All landing-page copy and CTA behaviour lives here so it can be edited
 * without touching component markup.
 *
 * Action shapes understood by useAction():
 *   { type: 'scroll', target: '<section id>' }
 *   { type: 'onboard', role: 'enterprise' | 'partner' }   → scrolls to the
 *       onboarding CTA and highlights the matching button
 *   { type: 'placeholder', title, message }               → shows a notice;
 *       swap for real routes once auth pages exist
 */

export const brand = {
  name: 'LOGIGO',
  tagline: 'Smart Logistics. Seamless Deliveries.',
  description:
    'Logigo is a smart B2B logistics platform that connects enterprises with reliable transportation and delivery partners.',
}

export const navLinks = [
  { label: 'Home', target: 'home' },
  { label: 'For Enterprises', target: 'enterprises' },
  { label: 'For Partners', target: 'partners' },
  { label: 'Services', target: 'services' },
  { label: 'How It Works', target: 'how-it-works' },
  { label: 'About Us', target: 'about' },
]

export const actions = {
  bookTransportation: { type: 'onboard', role: 'enterprise' },
  becomePartner: { type: 'onboard', role: 'partner' },
  enterpriseLogin: {
    type: 'placeholder',
    title: 'Enterprise Login',
    message: 'The enterprise portal is launching soon. Sign-in will open here once it is live.',
  },
  partnerLogin: {
    type: 'placeholder',
    title: 'Delivery Partner Login',
    message: 'The partner portal is launching soon. Sign-in will open here once it is live.',
  },
  registerBusiness: {
    type: 'placeholder',
    title: 'Register Your Business',
    message: 'Business onboarding opens soon. You will be able to create an enterprise account from here.',
  },
  registerPartner: {
    type: 'placeholder',
    title: 'Become a Delivery Partner',
    message: 'Partner onboarding opens soon. You will be able to register your fleet from here.',
  },
  manageShipments: {
    type: 'placeholder',
    title: 'Manage Shipments',
    message: 'Shipment management is part of the enterprise portal, which is launching soon.',
  },
  manageVehicles: {
    type: 'placeholder',
    title: 'Manage Vehicles',
    message: 'Fleet management is part of the partner portal, which is launching soon.',
  },
}

export const loginMenu = [
  {
    label: 'Enterprise Login',
    description: 'Book and track shipments',
    icon: 'Building2',
    action: actions.enterpriseLogin,
  },
  {
    label: 'Delivery Partner Login',
    description: 'Manage fleet and requests',
    icon: 'Truck',
    action: actions.partnerLogin,
  },
]

export const getStartedMenu = [
  {
    label: 'Register Your Business',
    description: 'Ship goods with verified partners',
    icon: 'Package',
    action: { type: 'onboard', role: 'enterprise' },
  },
  {
    label: 'Become a Delivery Partner',
    description: 'Grow with a steady stream of orders',
    icon: 'Handshake',
    action: { type: 'onboard', role: 'partner' },
  },
]

export const heroBenefits = [
  { label: 'Smart Vehicle Allocation', icon: 'Sparkles' },
  { label: 'Optimized Routes', icon: 'Route' },
  { label: 'Real-Time Tracking', icon: 'MapPin' },
]

export const enterpriseBenefits = [
  { title: 'Easy Transportation Booking', icon: 'MousePointerClick' },
  { title: 'Smart Vehicle Recommendations', icon: 'Sparkles' },
  { title: 'Capacity-Based Vehicle Allocation', icon: 'Weight' },
  { title: 'Multiple Pickup and Delivery Locations', icon: 'Waypoints' },
  { title: 'Shipment Tracking', icon: 'Radar' },
  { title: 'Transportation Cost Estimation', icon: 'Calculator' },
  { title: 'Digital Delivery Records', icon: 'FileCheck2' },
]

export const partnerBenefits = [
  { title: 'Register Your Transport Company', icon: 'Building2' },
  { title: 'Add and Manage Vehicles', icon: 'Truck' },
  { title: 'Register Drivers', icon: 'IdCard' },
  { title: 'Receive Transportation Requests', icon: 'Bell' },
  { title: 'Accept or Reject Orders', icon: 'ListChecks' },
  { title: 'Manage Vehicle Availability', icon: 'CalendarCheck' },
  { title: 'Monitor Deliveries', icon: 'Activity' },
  { title: 'Track Earnings', icon: 'Wallet' },
]

export const services = [
  {
    title: 'Transportation Management',
    description: 'Manage goods transportation from pickup to delivery.',
    icon: 'Truck',
  },
  {
    title: 'Smart Vehicle Allocation',
    description: 'Find suitable vehicles according to cargo weight and capacity.',
    icon: 'Sparkles',
  },
  {
    title: 'Route Optimization',
    description: 'Calculate efficient delivery routes and reduce unnecessary travel.',
    icon: 'Route',
  },
  {
    title: 'Multi-Stop Delivery',
    description: 'Manage multiple delivery points in one transportation journey.',
    icon: 'Waypoints',
  },
  {
    title: 'Live Shipment Tracking',
    description: 'Monitor delivery progress through location-based tracking.',
    icon: 'MapPinned',
  },
  {
    title: 'Warehouse Management',
    description: 'Manage storage availability and warehouse operations.',
    icon: 'Warehouse',
  },
  {
    title: 'Cargo Management',
    description: 'Organize shipments based on product type, weight and storage requirements.',
    icon: 'Boxes',
  },
  {
    title: 'Digital Proof of Delivery',
    description: 'Maintain digital delivery confirmation and records.',
    icon: 'ClipboardCheck',
  },
]

export const steps = [
  {
    title: 'Create an Order',
    description: 'Enterprise enters product, quantity, weight, pickup and delivery details.',
    icon: 'Package',
  },
  {
    title: 'Smart Vehicle Recommendation',
    description:
      'The platform recommends suitable vehicles based on cargo requirements and availability.',
    icon: 'Sparkles',
  },
  {
    title: 'Partner Accepts Request',
    description: 'Delivery partners receive transportation requests and can accept or reject them.',
    icon: 'Handshake',
  },
  {
    title: 'Pickup & Transportation',
    description: 'The assigned driver collects the goods and starts transportation.',
    icon: 'Truck',
  },
  {
    title: 'Live Tracking',
    description: "The enterprise can monitor the shipment's progress.",
    icon: 'Radar',
  },
  {
    title: 'Successful Delivery',
    description: 'Goods are delivered to the receiver and proof of delivery is recorded.',
    icon: 'PackageCheck',
  },
]

export const whyChooseUs = [
  {
    title: 'Intelligent Vehicle Recommendations',
    description:
      'Every order is matched to vehicles that fit its cargo, so you never pay for empty space or overload a truck.',
    icon: 'Sparkles',
  },
  {
    title: 'Capacity-Based Allocation',
    description: 'Weight and volume drive the match, not guesswork.',
    icon: 'Weight',
  },
  {
    title: 'Multi-Stop Route Optimization',
    description: 'Plan several drops in one efficient journey.',
    icon: 'Route',
  },
  {
    title: 'Real-Time Shipment Visibility',
    description: 'Follow each consignment from pickup to proof of delivery.',
    icon: 'Radar',
  },
  {
    title: 'Enterprise & Transporter Connectivity',
    description: 'Businesses and fleet owners meet on one trusted network.',
    icon: 'Network',
  },
  {
    title: 'Centralized Logistics Management',
    description: 'Orders, vehicles, routes and records in a single workspace.',
    icon: 'LayoutDashboard',
  },
]

/**
 * ILLUSTRATIVE PLACEHOLDERS — not real platform figures.
 * Replace `value` with live data (or fetch it) before launch, then set
 * `isPlaceholder` to false to remove the "Sample" label.
 */
export const statistics = [
  { label: 'Enterprises Connected', value: 500, suffix: '+', icon: 'Building2', isPlaceholder: true },
  { label: 'Delivery Partners', value: 1200, suffix: '+', icon: 'Handshake', isPlaceholder: true },
  { label: 'Vehicles in Network', value: 3500, suffix: '+', icon: 'Truck', isPlaceholder: true },
  { label: 'Shipments Managed', value: 25000, suffix: '+', icon: 'PackageCheck', isPlaceholder: true },
]

export const aboutValues = [
  { title: 'Organized', description: 'Every order, vehicle and delivery in one place.', icon: 'Layers' },
  { title: 'Transparent', description: 'Clear status and records for both sides.', icon: 'Eye' },
  { title: 'Efficient', description: 'Smarter matching and routes, less wasted travel.', icon: 'Zap' },
]

export const footerColumns = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', action: { type: 'scroll', target: 'about' } },
      { label: 'Services', action: { type: 'scroll', target: 'services' } },
      { label: 'How It Works', action: { type: 'scroll', target: 'how-it-works' } },
      { label: 'Contact', action: { type: 'scroll', target: 'contact' } },
    ],
  },
  {
    title: 'For Enterprises',
    links: [
      { label: 'Book Transportation', action: actions.bookTransportation },
      { label: 'Enterprise Login', action: actions.enterpriseLogin },
      { label: 'Manage Shipments', action: actions.manageShipments },
    ],
  },
  {
    title: 'For Delivery Partners',
    links: [
      { label: 'Become a Partner', action: actions.becomePartner },
      { label: 'Partner Login', action: actions.partnerLogin },
      { label: 'Manage Vehicles', action: actions.manageVehicles },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Help Center', action: placeholder('Help Center') },
      { label: 'FAQs', action: placeholder('FAQs') },
      { label: 'Privacy Policy', action: placeholder('Privacy Policy') },
      { label: 'Terms & Conditions', action: placeholder('Terms & Conditions') },
    ],
  },
]

/** Contact details are placeholders: replace before launch. */
export const contact = {
  email: 'support@yourcompany.com',
  phone: '+91 00000 00000',
}

export const socials = [
  { label: 'LinkedIn', icon: 'linkedin' },
  { label: 'X', icon: 'x' },
  { label: 'Instagram', icon: 'instagram' },
  { label: 'Facebook', icon: 'facebook' },
]

function placeholder(title) {
  return { type: 'placeholder', title, message: `The ${title} page is coming soon.` }
}
