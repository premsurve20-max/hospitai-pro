/* HospitAI Pro — AI Engine (Rule-Based, No API Key Required) */

function clamp(v, min, max) { return Math.min(max, Math.max(min, v)); }
function scoreLevel(s) {
  if (s >= 75) return 'Excellent';
  if (s >= 55) return 'Good';
  if (s >= 35) return 'Needs Improvement';
  return 'Poor';
}
function riskLevel(s) {
  if (s <= 25) return 'Low';
  if (s <= 50) return 'Medium';
  if (s <= 75) return 'High';
  return 'Critical';
}
function overallGrade(avg) {
  if (avg >= 80) return 'A';
  if (avg >= 65) return 'B';
  if (avg >= 50) return 'C';
  if (avg >= 35) return 'D';
  return 'F';
}

async function analyseCustomHotel(fd) {
  const rooms      = parseFloat(fd.rooms)       || 100;
  const occupancy  = parseFloat(fd.occupancy)   || 60;
  const rating     = parseFloat(fd.rating)      || 3.0;
  const complaints = parseFloat(fd.complaints)  || 10;
  const respTime   = parseFloat(fd.responseTime)|| 30;
  const energy     = parseFloat(fd.energy)      || 50000;
  const water      = parseFloat(fd.water)       || 350;
  const waste      = parseFloat(fd.waste)       || 1500;
  const logins     = parseFloat(fd.logins)      || 50;
  const staff      = parseFloat(fd.staff)       || 30;
  const audit      = parseFloat(fd.audit)       || 12;
  const recycling  = fd.recycling  || 'No';
  const renewable  = fd.renewable  || 'No';
  const encryption = fd.encryption || 'No';
  const gdpr       = fd.gdpr       || 'Non-compliant';
  const hotelType  = fd.hotelType  || 'Business hotel';

  // CX Score
  let cx = 50;
  cx += clamp((rating - 3) * 15, -30, 30);
  cx -= clamp((complaints / rooms) * 80, 0, 25);
  cx -= clamp((respTime - 10) * 0.5, 0, 20);
  cx += occupancy > 70 ? 10 : occupancy > 50 ? 5 : 0;
  cx = clamp(Math.round(cx), 5, 100);

  const ratingComment = rating >= 4.5 ? 'Exceptional guest satisfaction scores indicate a strong service culture.' :
    rating >= 3.5 ? 'Guest ratings are above average, reflecting generally positive experiences.' :
    rating >= 2.5 ? 'Ratings suggest inconsistent service quality requiring attention.' :
    'Low guest ratings signal serious service delivery issues that need immediate action.';
  const complaintComment = complaints <= 5 ? 'The very low complaint volume demonstrates effective front-line service resolution.' :
    complaints <= 15 ? 'Complaint levels are within acceptable industry norms for this hotel size.' :
    complaints <= 30 ? 'Elevated complaint frequency points to recurring operational gaps.' :
    'High complaint volume is significantly impacting guest satisfaction and reputation.';
  const responseComment = respTime <= 10 ? 'Rapid response times reinforce a guest-first service philosophy.' :
    respTime <= 25 ? 'Response times are reasonable but faster resolution would boost scores.' :
    'Slow response times are a key driver of guest frustration and negative reviews.';
  const cx_analysis = `${ratingComment} ${complaintComment} ${responseComment}`;

  // Sustainability Score
  let sus = 50;
  const energyPerRoom = energy / rooms;
  sus -= clamp((energyPerRoom - 400) / 20, 0, 20);
  sus += energyPerRoom < 300 ? 10 : 0;
  sus -= clamp((water - 250) / 15, 0, 15);
  const wastePerRoom = waste / rooms;
  sus -= clamp((wastePerRoom - 8) / 2, 0, 10);
  if (recycling.includes('Yes'))    sus += 12;
  else if (recycling === 'Partial') sus += 6;
  if (renewable.includes('Yes'))    sus += 13;
  else if (renewable === 'Partial') sus += 6;
  sus = clamp(Math.round(sus), 5, 100);

  const energyComment = energyPerRoom < 300 ? 'Energy consumption per room is well below industry average — a strong green indicator.' :
    energyPerRoom < 450 ? 'Energy use is within acceptable range but efficiency upgrades could yield savings.' :
    'Above-average energy consumption per room points to outdated systems or poor efficiency practices.';
  const waterComment = water < 200 ? 'Excellent water conservation practices are evident in per-room daily usage.' :
    water < 300 ? 'Water usage is moderate; targeted conservation measures could reduce costs further.' :
    'High water usage per room suggests a need for low-flow fixtures and conservation programs.';
  const greenComment = (recycling.includes('Yes') && renewable.includes('Yes'))
    ? 'Active recycling and renewable energy adoption demonstrate strong environmental commitment.'
    : (!recycling.includes('Yes') && !renewable.includes('Yes'))
    ? 'The absence of recycling programs and renewable energy represents a major sustainability gap.'
    : 'Partial green initiatives are in place; expanding these programs would significantly improve the index.';
  const sus_analysis = `${energyComment} ${waterComment} ${greenComment}`;

  // Security Score
  let sec = 20;
  sec += clamp(logins / 5, 0, 25);
  sec += clamp((staff - 20) * 0.4, 0, 15);
  sec += clamp((audit - 6) * 2, 0, 20);
  if (encryption === 'No')           sec += 20;
  else if (encryption === 'Partial') sec += 10;
  if (gdpr === 'Non-compliant')      sec += 15;
  else if (gdpr === 'In progress')   sec += 7;
  sec = clamp(Math.round(sec), 5, 100);

  const loginComment = logins <= 20 ? 'Low failed login counts suggest effective access controls and user awareness.' :
    logins <= 60 ? 'Moderate failed login activity warrants monitoring but is not yet alarming.' :
    'High failed login volume indicates potential brute-force attempts or weak password policies.';
  const accessComment = staff <= 20 ? 'Data access is appropriately restricted to a small, controlled group.' :
    staff <= 40 ? 'Staff data access levels are manageable with proper role-based controls.' :
    'A large number of staff with data access significantly increases the insider threat surface.';
  const complianceComment = (encryption.includes('Yes') && gdpr === 'Fully compliant')
    ? 'Full encryption and GDPR compliance demonstrate a mature data security posture.'
    : (encryption === 'No' || gdpr === 'Non-compliant')
    ? 'Missing encryption or GDPR non-compliance creates serious legal and reputational risk.'
    : 'Partial compliance measures are in place; completing these is a priority to reduce exposure.';
  const sec_analysis = `${loginComment} ${accessComment} ${complianceComment}`;

  // Recommendations
  const recos = [];
  if (cx < 65)                          recos.push('Implement a real-time guest feedback system to catch and resolve issues before check-out.');
  if (respTime > 20)                    recos.push('Set a target response time of under 15 minutes for all guest requests and complaints.');
  if (sus < 60)                         recos.push('Conduct an energy audit and upgrade to LED lighting and smart thermostats in all rooms.');
  if (!recycling.includes('Yes'))       recos.push('Launch a property-wide recycling and waste-separation programme with visible guest participation.');
  if (!renewable.includes('Yes'))       recos.push('Explore solar panel installation or a green energy tariff to reduce carbon footprint.');
  if (sec > 50)                         recos.push('Enforce multi-factor authentication (MFA) for all staff accounts with data access.');
  if (encryption !== 'Yes — full')      recos.push('Upgrade to full end-to-end data encryption across all guest-facing and back-office systems.');
  if (gdpr !== 'Fully compliant')       recos.push('Engage a data privacy consultant to achieve full GDPR compliance within 90 days.');
  if (audit > 9)                        recos.push('Schedule a comprehensive security audit immediately and move to a 6-month audit cycle.');
  recos.push('Train all customer-facing staff quarterly on service recovery and guest experience best practices.');
  const recommendations = recos.slice(0, 5);

  // Overall
  const secGoodScore = 100 - sec;
  const avgScore = (cx + sus + secGoodScore) / 3;
  const grade = overallGrade(avgScore);
  const best  = cx >= sus && cx >= secGoodScore ? 'customer experience' : sus >= secGoodScore ? 'sustainability' : 'data security';
  const worst = cx <= sus && cx <= secGoodScore ? 'customer experience' : sus <= secGoodScore ? 'sustainability' : 'data security';
  const overall_summary = `${fd.hotelName} achieves an overall grade of ${grade}, performing strongest in ${best} and showing the most room for improvement in ${worst}. As a ${hotelType}, the property ${grade <= 'B' ? 'demonstrates competitive operational standards' : 'faces meaningful operational challenges'} across the three key pillars. Prioritising the recommendations below will drive measurable improvements in guest satisfaction, environmental impact and risk posture.`;

  return {
    cx_score: cx, cx_level: scoreLevel(cx),
    cx_summary: `Guest experience score of ${cx}/100 based on ratings, complaints and response metrics.`,
    cx_analysis,
    sus_score: sus, sus_level: scoreLevel(sus),
    sus_summary: `Sustainability index of ${sus}/100 based on energy, water, waste and green initiatives.`,
    sus_analysis,
    sec_score: sec, sec_risk: riskLevel(sec),
    sec_summary: `Data breach risk score of ${sec}/100 — ${riskLevel(sec).toLowerCase()} exposure level.`,
    sec_analysis,
    recommendations,
    overall_grade: grade,
    overall_summary,
  };
}

async function analyseHotelFromDataset(hotel) {
  const rating    = parseFloat(hotel.avg_rating)     || 5;
  const sentiment = parseFloat(hotel.sentiment_score)|| 50;
  const highPct   = hotel.review_count ? (hotel.high_reviews / hotel.review_count) * 100 : 50;
  const lowPct    = hotel.review_count ? (hotel.low_reviews  / hotel.review_count) * 100 : 20;

  let cx = 30;
  cx += clamp((rating / 10) * 40, 0, 40);
  cx += clamp((sentiment - 50) * 0.4, -15, 20);
  cx += clamp(highPct * 0.2, 0, 15);
  cx -= clamp(lowPct  * 0.3, 0, 15);
  cx = clamp(Math.round(cx), 5, 100);

  let sus = clamp(48 + Math.round((hotel.staff_mentions || 0) * 0.1), 30, 85);
  let sec = clamp(35 + Math.round((100 - sentiment) * 0.15), 15, 75);

  const strengths  = buildDataStrengths(hotel);
  const weaknesses = buildDataWeaknesses(hotel);
  const secGoodScore = 100 - sec;
  const avgScore = (cx + sus + secGoodScore) / 3;

  const line1 = sentiment > 65
    ? `Guest sentiment for ${hotel.name} is predominantly positive, driven by strong mentions of staff and cleanliness.`
    : `Guest sentiment analysis reveals mixed feedback, with service consistency emerging as a key improvement area.`;
  const line2 = cx >= 70
    ? `The hotel maintains a competitive customer experience score, positioning it well within its market segment.`
    : `Addressing core service gaps could meaningfully lift the customer experience score and online ratings.`;

  const recos = [];
  if (cx  < 65) recos.push('Introduce a structured guest feedback loop to identify and resolve recurring complaints.');
  if (sus < 55) recos.push('Develop a sustainability roadmap including energy audits and waste reduction targets.');
  if (sec > 50) recos.push('Strengthen access controls and schedule a full cybersecurity audit.');
  recos.push('Invest in staff training programmes focused on service excellence and guest recovery.');
  recos.push('Leverage positive review keywords in marketing communications to attract target guests.');

  return {
    cx_score: cx, cx_level: scoreLevel(cx),
    sus_score: sus, sus_level: scoreLevel(sus),
    sec_score: sec, sec_risk: riskLevel(sec),
    strengths, weaknesses,
    cx_insight: `${line1} ${line2}`,
    recommendations: recos.slice(0, 3),
    overall_grade: overallGrade(avgScore),
  };
}

function buildDataStrengths(hotel) {
  const s = [];
  if ((hotel.avg_rating     || 0) >= 7)  s.push('Strong overall guest ratings above industry average');
  if ((hotel.staff_mentions || 0) > 50)  s.push('Highly praised staff and service quality');
  if ((hotel.clean_mentions || 0) > 40)  s.push('Consistently recognised cleanliness standards');
  if ((hotel.loc_mentions   || 0) > 40)  s.push('Favourable location frequently highlighted by guests');
  if ((hotel.food_mentions  || 0) > 30)  s.push('Positive food and dining experience mentions');
  if ((hotel.sentiment_score|| 0) > 70)  s.push('High overall sentiment score from guest reviews');
  return s.slice(0, 3).length ? s.slice(0, 3) : ['Established brand presence', 'Operational consistency', 'Guest retention potential'];
}

function buildDataWeaknesses(hotel) {
  const w = [];
  if ((hotel.avg_rating || 10) < 6) w.push('Below-average guest ratings need urgent attention');
  if ((hotel.low_reviews || 0) > (hotel.review_count || 1) * 0.3) w.push('High proportion of low-score reviews');
  if ((hotel.sentiment_score || 100) < 50) w.push('Negative sentiment dominant in guest feedback');
  return w.slice(0, 2).length ? w.slice(0, 2) : ['Limited sustainability data available', 'Security posture not fully assessed'];
}

/* ─── UI helpers — unchanged from original ─── */
function badgeClass(level) {
  const map = { 'Excellent':'badge-teal','Good':'badge-teal','Fair':'badge-amber','Needs Improvement':'badge-amber','Poor':'badge-red','Low':'badge-teal','Medium':'badge-amber','High':'badge-red','Critical':'badge-red','A':'badge-teal','B':'badge-teal','C':'badge-amber','D':'badge-red','F':'badge-red' };
  return map[level] || 'badge-gray';
}
function barClass(score, isRisk=false) {
  if (isRisk) { return score <= 30 ? 'fill-green' : score <= 60 ? 'fill-amber' : 'fill-red'; }
  return score >= 75 ? 'fill-green' : score >= 50 ? 'fill-amber' : 'fill-red';
}
function getHistory() { return JSON.parse(localStorage.getItem('hospitai_history') || '[]'); }
function saveToHistory(name, result) {
  const h = getHistory();
  h.unshift({ id: Date.now(), date: new Date().toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}), name, ...result });
  localStorage.setItem('hospitai_history', JSON.stringify(h.slice(0,30)));
}
