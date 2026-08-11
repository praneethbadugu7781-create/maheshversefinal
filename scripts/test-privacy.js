function sanitizePropertyForPublic(property) {
  const doc = { ...property };

  const vis = doc.visibility || {
    projectName: true,
    location: true,
    category: true,
    size: true,
    quotedPrice: true,
    loanDetails: true,
    cardRate: true,
    reraNumber: true,
    lpNumber: true,
    expectedDeliveryDate: true,
    landShare: true,
    amenities: true,
    nearbyLandmarks: true,
    images: true,
  };

  const publicProperty = {
    _id: String(doc._id),
    projectCode: doc.projectCode || 'MRV-0000',
    region: doc.region,
    published: doc.published ?? true,
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : undefined,
    visibility: vis,
  };

  // 1. NEVER include internal confidential fields (customerName and finalPrice strictly discarded)

  // 2. Project Name
  if (vis.projectName) {
    publicProperty.projectName = doc.projectName;
  }

  // 3. Location & Area
  if (vis.location) {
    publicProperty.area = doc.area;
    publicProperty.location = doc.location;
  }

  // 4. Category
  if (vis.category) {
    publicProperty.category = doc.category;
  }

  // 5. Size
  if (vis.size) {
    publicProperty.size = doc.size;
    publicProperty.bhk = doc.bhk;
    publicProperty.units = doc.units;
    publicProperty.floors = doc.floors;
  }

  // 6. Quoted Price
  if (vis.quotedPrice) {
    publicProperty.quotedPrice = doc.quotedPrice;
  }

  // 7. Legal & Financial
  if (vis.loanDetails) {
    publicProperty.loanDetails = doc.loanDetails;
  }
  if (vis.cardRate) {
    publicProperty.cardRate = doc.cardRate;
  }
  if (vis.reraNumber) {
    publicProperty.reraNumber = doc.reraNumber;
  }
  if (vis.lpNumber) {
    publicProperty.lpNumber = doc.lpNumber;
    publicProperty.lpStatus = doc.lpStatus;
  }
  if (vis.expectedDeliveryDate) {
    publicProperty.expectedDeliveryDate = doc.expectedDeliveryDate;
  }
  if (vis.landShare) {
    publicProperty.landShare = doc.landShare;
  }

  if (vis.amenities) {
    publicProperty.amenities = Array.isArray(doc.amenities) ? doc.amenities : [];
  }
  if (vis.nearbyLandmarks) {
    publicProperty.nearbyLandmarks = Array.isArray(doc.nearbyLandmarks) ? doc.nearbyLandmarks : [];
  }
  if (vis.images) {
    publicProperty.images = Array.isArray(doc.images) ? doc.images : [];
  } else {
    publicProperty.images = [];
  }

  return publicProperty;
}

console.log('--- RUNNING SERVER-SIDE PRIVACY SANITIZATION AUDIT ---');

const mockRawProperty = {
  _id: '65a123456789abcdef012345',
  projectCode: 'MRV-VJA-0102',
  projectName: 'Confidential Royal Villa',
  customerName: 'SECRET OWNER NAME (Koteswara Rao)',
  region: 'Vijayawada',
  area: 'Kanuru',
  location: 'Near VR Siddhartha College',
  category: 'Villa',
  size: '3,200 sq.ft',
  bhk: '4 BHK',
  quotedPrice: '₹ 19,500,000',
  finalPrice: 'SECRET BOTTOM PRICE (₹ 17,500,000)',
  loanDetails: 'HDFC Bank',
  cardRate: '₹ 6,000/sqft',
  reraNumber: 'P03240091823',
  lpNumber: 'LP/2024/99',
  images: ['https://example.com/villa.jpg'],
  visibility: {
    projectName: false, // HIDDEN PROJECT NAME -> MUST SHOW CODE ONLY
    location: true,
    category: true,
    size: true,
    quotedPrice: true,
    loanDetails: false, // HIDDEN LOAN DETAILS
    cardRate: false,    // HIDDEN CARD RATE
    reraNumber: true,
    lpNumber: false,    // HIDDEN LP NUMBER
    images: true,
  },
  published: true,
};

const sanitized = sanitizePropertyForPublic(mockRawProperty);

console.log('\nSanitized Public Output Payload:');
console.log(JSON.stringify(sanitized, null, 2));

let passed = true;

if ('customerName' in sanitized || JSON.stringify(sanitized).includes('SECRET OWNER NAME')) {
  console.error('FAILED: customerName leaked into public payload!');
  passed = false;
}

if ('finalPrice' in sanitized || JSON.stringify(sanitized).includes('SECRET BOTTOM PRICE')) {
  console.error('FAILED: finalPrice leaked into public payload!');
  passed = false;
}

if (sanitized.projectName !== undefined) {
  console.error('FAILED: Hidden projectName was returned in public payload!');
  passed = false;
}

if (sanitized.loanDetails !== undefined) {
  console.error('FAILED: Hidden loanDetails was returned in public payload!');
  passed = false;
}

if (sanitized.cardRate !== undefined) {
  console.error('FAILED: Hidden cardRate was returned in public payload!');
  passed = false;
}

if (sanitized.lpNumber !== undefined) {
  console.error('FAILED: Hidden lpNumber was returned in public payload!');
  passed = false;
}

if (sanitized.projectCode !== 'MRV-VJA-0102') {
  console.error('FAILED: projectCode missing or incorrect!');
  passed = false;
}

if (passed) {
  console.log('\nALL SERVER-SIDE PRIVACY AUDIT CHECKS PASSED SUCCESSFULLY!');
} else {
  console.error('\nPRIVACY AUDIT FAILED!');
  process.exit(1);
}
