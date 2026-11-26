const venues=require('./venues.json');
const destinations=[...new Set(venues.map(v=>v.destination))];
const allowed=new Set(['vegetarian','vegan','halal','gluten-free','none']);

test('India-first catalog includes Hyderabad and multiple Indian destinations',()=>{
  expect(destinations).toContain('Hyderabad, India');
  expect(destinations.length).toBeGreaterThanOrEqual(8);
  expect(destinations.every(d=>d.endsWith(', India'))).toBe(true);
});

test('every sample venue has valid price, coordinates, dietary tags and 24-hour hours',()=>{
  for(const venue of venues){
    expect(venue.name).toBeTruthy();
    expect(Number.isFinite(venue.pricePerPerson)).toBe(true);
    expect(venue.pricePerPerson).toBeGreaterThanOrEqual(0);
    expect(venue.coordinates.lat).toBeGreaterThanOrEqual(-90);
    expect(venue.coordinates.lat).toBeLessThanOrEqual(90);
    expect(venue.coordinates.lng).toBeGreaterThanOrEqual(-180);
    expect(venue.coordinates.lng).toBeLessThanOrEqual(180);
    expect(allowed.has(venue.dietaryTags[0])).toBe(true);
    expect(venue.dietaryTags.every(tag=>allowed.has(tag))).toBe(true);
    expect(venue.hours.open).toMatch(/^([01]\d|2[0-3]):[0-5]\d$/);
    expect(venue.hours.close).toMatch(/^([01]\d|2[0-3]):[0-5]\d$/);
  }
});

test('catalog demonstrates free attractions, premium options and restricted-hour venues',()=>{
  expect(venues.some(v=>v.pricePerPerson===0)).toBe(true);
  expect(venues.some(v=>v.pricePerPerson>=1000)).toBe(true);
  expect(venues.some(v=>v.hours.close<='17:30')).toBe(true);
  const tags=new Set(venues.flatMap(v=>v.dietaryTags));
  for(const tag of ['vegetarian','vegan','halal','gluten-free']) expect(tags.has(tag)).toBe(true);
});
