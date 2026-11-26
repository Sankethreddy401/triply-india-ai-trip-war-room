require('dotenv').config();
const connect=require('./config/db');
const {Venue,User,Trip,ItineraryItem}=require('./models');
const venues=require('./data/venues.json');
const bcrypt=require('bcryptjs');

(async()=>{
  await connect();
  for (const venue of venues) {
    await Venue.updateOne({destination:venue.destination,name:venue.name},{$set:venue},{upsert:true});
  }

  let user=await User.findOne({email:'demo@tripwarroom.dev'});
  if(!user){
    user=await User.create({
      email:'demo@tripwarroom.dev',displayName:'Aarav Sharma',
      passwordHash:await bcrypt.hash('TripDemo123!',12),role:'admin',
      preferences:{dietaryTags:['vegetarian'],budgetCeiling:1200,categories:['culture','food','sightseeing']}
    });
  } else {
    user.displayName='Aarav Sharma';
    user.role='admin';
    user.preferences={dietaryTags:['vegetarian'],budgetCeiling:1200,categories:['culture','food','sightseeing']};
    await user.save();
  }

  let trip=await Trip.findOne({inviteCode:'TRIP2026'});
  if(!trip){
    trip=await Trip.create({leaderUserId:user._id,destination:'Hyderabad, India',startDate:new Date('2026-12-12'),endDate:new Date('2026-12-16'),totalBudget:35000,inviteCode:'TRIP2026',participantIds:[user._id],roles:{[String(user._id)]:'leader'},settings:{maxParticipants:8}});
  } else {
    await ItineraryItem.deleteMany({tripId:trip._id});
    trip.leaderUserId=user._id;
    trip.destination='Hyderabad, India';
    trip.startDate=new Date('2026-12-12');
    trip.endDate=new Date('2026-12-16');
    trip.totalBudget=35000;
    trip.participantIds=[user._id];
    trip.roles=new Map([[String(user._id),'leader']]);
    trip.settings={maxParticipants:8,locked:false,mutedParticipantIds:[]};
    await trip.save();
  }
  console.log(`Seed complete: ${venues.length} India-first sample venues upserted across ${new Set(venues.map(v=>v.destination)).size} destinations.`);
  console.log('Demo login: demo@tripwarroom.dev / TripDemo123! | invite: TRIP2026');
  console.log('All catalog prices and transport figures are illustrative INR sample data, not live quotes.');
  process.exit(0);
})().catch(e=>{console.error(e);process.exit(1)});
