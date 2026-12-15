export const BUSINESS = {
  name: "BrightWalls Painting",
  phone: "+1 (555) 014-2290",
  phoneHref: "tel:+15550142290",
  whatsapp: "https://wa.me/15550142290",
  email: "hello@brightwalls.example",
  hours: "Mon–Sat · 8am – 7pm",
};

export const IMG = {
  hero: "https://images.pexels.com/photos/7218683/pexels-photo-7218683.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1100",
  team: "https://images.pexels.com/photos/36153946/pexels-photo-36153946.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  detail: "https://images.pexels.com/photos/5583116/pexels-photo-5583116.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1000",
  prep: "https://images.pexels.com/photos/7217983/pexels-photo-7217983.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1000",
  finish: "https://images.pexels.com/photos/8481711/pexels-photo-8481711.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1000",
};

export const SERVICES = [
  { id: "interior", icon: "Paintbrush", title: "Interior Painting", text: "Walls, ceilings, trims and doors finished with low-odour, washable paints.", tag: "Most booked" },
  { id: "exterior", icon: "Home", title: "Exterior Painting", text: "Weather-proof coatings that protect your facade and lift curb appeal.", tag: "" },
  { id: "texture", icon: "Layers", title: "Texture & Designer Finishes", text: "Stucco, roller, sponge and accent-wall textures for a custom look.", tag: "" },
  { id: "waterproofing", icon: "Droplets", title: "Waterproofing", text: "Terrace, roof, bathroom and wall damp-proofing with long-life membranes.", tag: "" },
  { id: "repair", icon: "Hammer", title: "Wall Repair & Putty", text: "Crack filling, damp patch repair and smooth putty before every coat.", tag: "" },
  { id: "commercial", icon: "Building2", title: "Offices & Commercial", text: "After-hours painting for shops, offices and rental properties.", tag: "" },
] as const;

export const SERVICE_OPTIONS = [
  "Interior Painting",
  "Exterior Painting",
  "Texture & Designer Finishes",
  "Waterproofing",
  "Wall Repair & Putty",
  "Offices & Commercial",
  "Not sure – need advice",
];

export const STEPS = [
  { title: "Free site visit", text: "We measure, inspect surfaces and listen to what you want." },
  { title: "Fixed written quote", text: "One clear price covering paint, labour and prep. No surprises." },
  { title: "Prep & protect", text: "Furniture covered, floors masked, walls sanded and primed." },
  { title: "Paint & finish", text: "Two coats applied by trained painters with a clean edge." },
  { title: "Walkthrough", text: "We inspect together and touch up anything before we leave." },
];

export const STATS = [
  { value: "1,200+", label: "Homes painted" },
  { value: "2 yrs", label: "Written warranty" },
  { value: "4.9★", label: "Average rating" },
  { value: "48 hrs", label: "Quote turnaround" },
];

export const REVIEWS = [
  { name: "Priya S.", where: "3BHK apartment", text: "The team arrived on time, covered everything and finished two days early. The walls look flawless and the site was spotless." },
  { name: "Daniel R.", where: "Exterior repaint", text: "Fixed quote, no hidden extras. Our house looks brand new and the neighbours keep asking for their number." },
  { name: "Meera K.", where: "Terrace waterproofing", text: "Monsoon came and not a single leak. Honest advice on what we actually needed versus what we didn't." },
];

export const FAQS = [
  { q: "How long does a typical home take?", a: "A 2-bedroom flat usually takes 3–4 days, and a 3-bedroom 5–6 days, depending on surface repairs and drying time between coats." },
  { q: "Do I need to move the furniture?", a: "No. We move, cover and put back furniture ourselves. Please just clear fragile and personal items." },
  { q: "Are quotes really fixed?", a: "Yes. Once you approve the written quote, the price only changes if you ask us to add work." },
  { q: "What does the 2-year warranty cover?", a: "Peeling, blistering and flaking caused by our workmanship or application. See section 7 of the Terms & Conditions for the full details." },
  { q: "Can you help choose colours?", a: "Absolutely. We bring shade cards and can create sample patches on your wall before you decide." },
];

export const THEMES = [
  { id: "terracotta", label: "Terracotta", color: "#c8553d" },
  { id: "sage", label: "Sage", color: "#5b7f5e" },
  { id: "indigo", label: "Indigo", color: "#3f4bb8" },
  { id: "sunny", label: "Sunny", color: "#e39a0b" },
  { id: "ocean", label: "Ocean", color: "#0e8a9b" },
  { id: "rose", label: "Rose", color: "#d6456b" },
  { id: "slate", label: "Slate", color: "#1f2937" },
];

export const NAV = [
  { id: "services", label: "Services" },
  { id: "process", label: "How it works" },
  { id: "reviews", label: "Reviews" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Get a quote" },
];

export const TERMS: { title: string; body: string[] }[] = [
  {
    title: "1. Quotes & estimates",
    body: [
      "All quotes are provided in writing after a site visit and remain valid for 30 days from the date of issue.",
      "The quoted price covers the scope of work, materials and labour listed. Any additional work requested later will be quoted and agreed before it begins.",
    ],
  },
  {
    title: "2. Booking & payment",
    body: [
      "A booking is confirmed once you approve the quote and pay the agreed advance. Remaining payments are due at the milestones stated in the quote, and the final payment is due on completion and walkthrough.",
      "Late payments may pause work until the outstanding amount is settled.",
    ],
  },
  {
    title: "3. Scheduling & weather",
    body: [
      "Start and completion dates are estimates. Exterior, waterproofing and some interior work depends on weather and drying conditions, and we may reschedule for safety or quality reasons.",
      "We will notify you as early as possible of any changes.",
    ],
  },
  {
    title: "4. Access & your responsibilities",
    body: [
      "You agree to provide safe access to the property, water and electricity, and to remove valuables and fragile items from work areas.",
      "We will move, cover and protect standard furniture. Please tell us in advance about any hazardous materials, known damp areas or structural concerns.",
    ],
  },
  {
    title: "5. Surface condition & colours",
    body: [
      "Existing damp, cracks, flaking or structural issues may affect results. Where hidden problems are discovered, we will discuss options and costs with you before continuing.",
      "Colours may look different on screen, on shade cards and on the wall depending on light and surface. We recommend approving a sample patch before full application.",
    ],
  },
  {
    title: "6. Changes & cancellation",
    body: [
      "You may reschedule or cancel with at least 48 hours' notice before the start date. Costs for materials already ordered or custom-mixed and work already completed are non-refundable.",
      "Changes to scope, colours or finishes after work has started may affect price and timeline.",
    ],
  },
  {
    title: "7. 2-year workmanship warranty",
    body: [
      "We warrant our painting workmanship for 2 years from the completion date against peeling, blistering and flaking caused by application defects.",
      "The warranty does not cover damage from water leaks or rising damp not covered by our waterproofing scope, structural movement, physical damage, abuse, improper cleaning, or fading from normal sun exposure. Waterproofing work is covered by the terms stated in its individual quote.",
      "To make a claim, contact us in writing with photos and your job reference. We will inspect and, if covered, repair at no charge.",
    ],
  },
  {
    title: "8. Liability",
    body: [
      "We take every reasonable care of your property. Our liability for any claim is limited to the cost of repairing the affected work or the amount paid for the job, whichever is lower, except where the law does not allow this limit.",
      "We are not liable for pre-existing damage or conditions that were not disclosed or reasonably visible before work began.",
    ],
  },
  {
    title: "9. Privacy & enquiry form",
    body: [
      "When you submit the enquiry form we collect your name, phone number, email, selected service and message. We use these only to respond to your request, prepare quotes and manage your booking.",
      "Your details are sent to our secure enquiry form and are not sold to third parties. You may ask us to correct or delete your details at any time by contacting us.",
      "By submitting the form you agree that we may contact you by phone, WhatsApp, SMS or email about your enquiry.",
    ],
  },
  {
    title: "10. Changes to these terms",
    body: [
      "We may update these terms from time to time. The version in your signed or approved quote applies to your job.",
      "These terms are a general summary for website visitors and do not replace the written quote or contract for your project.",
    ],
  },
];
