// Deterministic offline evaluation on a generated interaction dataset.
// Run: node scripts/evaluate-recommendations.js
const venues=require('../data/venues.json');const {rankHybrid}=require('../services/engine');
const categories=[...new Set(venues.map(v=>v.category).filter(Boolean))];if(venues.length<5||!categories.length)throw Error('Need at least five venues with categories');
const users=Array.from({length:30},(_,i)=>({id:`u${i}`,preferred:categories[i%categories.length],group:categories[(i+1)%categories.length]}));
let hits=0,total=0;
for(const u of users){const train=[{category:u.preferred},{category:u.preferred}];const group=[{category:u.group},{category:u.group}];const heldout=venues.filter(v=>v.category===u.preferred).slice(0,5);if(!heldout.length)continue;const top=rankHybrid(venues,train,group).slice(0,5);const relevant=new Set(heldout.map(v=>v.name));hits+=top.filter(v=>relevant.has(v.name)).length;total+=5;}
const precisionAt5=total?hits/total:0;console.log(JSON.stringify({dataset:'generated-synthetic-interactions',users:users.length,venues:venues.length,precisionAt5:+precisionAt5.toFixed(3),target:0.6,passesTarget:precisionAt5>=0.6,limitations:'Synthetic category labels; replace with held-out real interactions generated through app testing for final evaluation.'},null,2));
