export const vehicles = [
  {
    slug: 'ford', make: 'Ford', examples: 'F-150, Escape, Explorer, and Transit',
    focus: 'If your pickup tows or regularly carries heavy equipment, tell us about your typical loads and mileage. We can help you plan fluid service, brakes, and other maintenance around that use.',
    links: ['drivetrain-service', 'fleet-service', 'brake-repair-and-service-in-yorktown-in'],
  },
  {
    slug: 'toyota', make: 'Toyota', examples: 'Camry, Corolla, RAV4, and Tacoma',
    focus: 'Tell us if you drive a hybrid or a gas-only Toyota so we can look up the right service schedule. Bring any past maintenance records, especially if you recently bought it used.',
    links: ['oil-change', 'hybrid-repair', 'pre-purchase-inspection'],
  },
  {
    slug: 'gmc', make: 'GMC', examples: 'Sierra, Terrain, Yukon, and Acadia',
    focus: 'If you’ve noticed a vibration, tell us whether it comes on at cruising speed, under load, or while braking. That information helps narrow down whether to start with the wheels, drivetrain, or brakes.',
    links: ['wheel-service-and-repair', 'drivetrain-service', 'transmission'],
  },
  {
    slug: 'chevrolet', make: 'Chevrolet', examples: 'Silverado, Equinox, Traverse, and Malibu',
    focus: 'For a towing or work vehicle, share the engine, drivetrain, and how the vehicle is used when scheduling. For a warning light, describe any changes in performance and when the light appears.',
    links: ['check-engine-light', 'cooling-system', 'fleet-service'],
  },
  {
    slug: 'mercedes-benz', make: 'Mercedes-Benz', examples: 'C-Class, E-Class, GLC, and GLE',
    focus: 'Share the exact model and service message, including whether it’s asking for Service A or Service B. We can look at the maintenance history and discuss what’s due for that vehicle.',
    links: ['oil-change', 'electrical-system-service', 'suspension-service-in-yorktown-in'],
  },
  {
    slug: 'nissan', make: 'Nissan', examples: 'Altima, Rogue, Sentra, and Frontier',
    focus: 'If you’re calling about hesitation or changes in how the transmission feels, let us know when it happens and if the vehicle has had any recent fluid service. The model and drivetrain help us plan the diagnosis.',
    links: ['transmission', 'engine-diagnostics', 'oil-change'],
  },
  {
    slug: 'jeep', make: 'Jeep', examples: 'Wrangler, Cherokee, Grand Cherokee, and Compass',
    focus: 'Let us know about lift kits, larger tires, and other modifications before an alignment or handling inspection. They can affect both the way the Jeep tracks and what can be adjusted.',
    links: ['wheel-alignment-service-in-yorktown-in', 'suspension-service-in-yorktown-in', 'drivetrain-service'],
  },
  {
    slug: 'porsche', make: 'Porsche', examples: '911, Boxster, Cayenne, and Macan',
    focus: 'Call with the model, year, and what you’re noticing so we can confirm the scope of work. For a recently purchased Porsche, bring service records so we can identify what has already been handled.',
    links: ['vehicle-inspection', 'brake-repair-and-service-in-yorktown-in', 'oil-change'],
  },
  {
    slug: 'acura', make: 'Acura', examples: 'MDX, RDX, TLX, and Integra',
    focus: 'If your Maintenance Minder is showing a code, note it when scheduling. We can use the code and the vehicle’s service history to discuss what’s due, including timing belt service on applicable engines.',
    links: ['oil-change', 'timing-belt-replacement', 'brake-repair-and-service-in-yorktown-in'],
  },
];

export const otherMakes = [
  ['More domestic makes', 'Buick', 'Cadillac', 'Chrysler', 'Dodge', 'Eagle', 'Geo', 'GM', 'Hummer', 'Lincoln', 'Mercury', 'Oldsmobile', 'Plymouth', 'Pontiac', 'Saturn'],
  ['More Asian makes', 'Daewoo', 'Honda', 'Hyundai', 'Infiniti', 'Isuzu', 'Kia', 'Lexus', 'Mazda', 'Mitsubishi', 'Scion', 'Subaru', 'Suzuki'],
  ['More European makes', 'Audi', 'BMW', 'Land Rover', 'MINI', 'Sprinter', 'Volkswagen', 'Volvo'],
];

export const vehicleHref = slug => '/vehicles/' + slug;
