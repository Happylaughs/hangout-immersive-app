// ==========================================================================
// HANGOUT Immersive Application Logic - Dynamic Caregiver Engine
// ==========================================================================

// --- Question Database (Adolescent vs Caregiver) ---
const questionBank = [
    {
        id: "q1",
        category: "WP2: Modal Split & Spatial Autonomy",
        adolescent: { title: "1. How do you primarily reach school or your main hanging spot?" },
        caregiver: { title: "1. How does the adolescent in your care primarily reach school or their main hanging spot?" },
        options: [
            { val: "crusader", ado: "Active Micromobility (Walk, bike, skate, or scooter)", car: "Active Micromobility (They walk, bike, skate, or scooter)" },
            { val: "overlord", ado: "Independent Public Transit (Subway, bus, or ferry)", car: "Independent Public Transit (They take the subway, bus, or ferry alone)" },
            { val: "dj", ado: "Escorted Transit (Parents, family members, or ride-hailing)", car: "Escorted Transit (I or another adult drop them off / ride-hailing)" },
            { val: "gladiator", ado: "Localized Proximity (Mostly stay in my immediate neighborhood)", car: "Localized Proximity (They mostly stay in our immediate neighborhood)" }
        ]
    },
    {
        id: "q2",
        category: "WP2: Modal Split & Spatial Autonomy",
        adolescent: { title: "2. Who usually makes the final decision on how you travel around Lisbon?" },
        caregiver: { title: "2. Who usually makes the final decision on how the adolescent travels around Lisbon?" },
        options: [
            { val: "overlord", ado: "Individual Choice: Independent route and timing selection", car: "Individual Choice: They independently select their route and timing" },
            { val: "crusader", ado: "Negotiated Choice: Subject to parental discussion or agreement", car: "Negotiated Choice: We discuss and agree upon their travel method" },
            { val: "dj", ado: "Restrained Choice: Parents or guardians dictate exactly how and when I go", car: "Restrained Choice: I dictate exactly how and when they travel" },
            { val: "gladiator", ado: "Systemic Choice: Determined entirely by transport availability and timetables", car: "Systemic Choice: Determined entirely by transport availability and timetables" }
        ]
    },
    {
        id: "q3",
        category: "WP2: Modal Split & Spatial Autonomy",
        adolescent: { title: "3. Imagine your primary transit option is suddenly canceled for the day. What happens?" },
        caregiver: { title: "3. Imagine the adolescent's primary transit option is suddenly canceled. What happens?" },
        options: [
            { val: "overlord", ado: "Intermodal Pivot: Instantly transition to an alternative transit route", car: "Intermodal Pivot: They instantly transition to an alternative transit route" },
            { val: "crusader", ado: "Active Resilience: Rely on walking, cycling, or physical push through", car: "Active Resilience: They rely on walking, cycling, or pushing through" },
            { val: "dj", ado: "Escorted Reliance: Schedule is disrupted unless an adult provides a ride", car: "Escorted Reliance: Their schedule is disrupted unless I provide a ride" },
            { val: "gladiator", ado: "Systemic Exclusion: Plans are canceled for the day; I am trapped", car: "Systemic Exclusion: Their plans are canceled; they are trapped" }
        ]
    },
    {
        id: "q4",
        category: "WP2: Modal Split & Spatial Autonomy",
        adolescent: { title: "4. How do you feel when traveling completely alone through the city?" },
        caregiver: { title: "4. How do you feel when the adolescent travels completely alone through the city?" },
        options: [
            { val: "overlord", ado: "Fully Independent and confident; I master these urban spaces", car: "Fully confident; they master these urban spaces safely" },
            { val: "crusader", ado: "Heightened Vigilance: Alert against traffic hazards or deficient infrastructure", car: "Heightened Vigilance: I worry about traffic hazards and infrastructure" },
            { val: "dj", ado: "Anxious/Displaced: I rarely travel without an adult escort", car: "Anxious: I rarely allow them to travel without an adult escort" },
            { val: "gladiator", ado: "Physically Exhausted by the environmental barriers required to travel", car: "Frustrated by the environmental barriers they must face to travel alone" }
        ]
    },
    {
        id: "q5",
        category: "WP1: Built Environment & Walkability",
        adolescent: { title: "5. Rate the quality of the sidewalks and pedestrian paths in your neighborhood:" },
        caregiver: { title: "5. Rate the quality of the sidewalks and pedestrian paths in your neighborhood:" },
        options: [
            { val: "overlord", ado: "Highly Accessible: Wide, smooth, and unobstructed paths", car: "Highly Accessible: Wide, smooth, and unobstructed paths" },
            { val: "gladiator", ado: "Severely Blocked: Deficient paths constantly obstructed by cars or infrastructure", car: "Severely Blocked: Deficient paths constantly obstructed by cars" },
            { val: "crusader", ado: "Interrupted: Decent pathways broken by high-speed, dangerous intersections", car: "Interrupted: Decent pathways broken by dangerous intersections" },
            { val: "dj", ado: "Unobserved: I rarely evaluate the pedestrian micro-environment", car: "Unobserved: I mostly drive, so I rarely evaluate pedestrian paths" }
        ]
    },
    {
        id: "q6",
        category: "WP1: Built Environment & Walkability",
        adolescent: { title: "6. What is the bicycle and micro-mobility infrastructure like near you?" },
        caregiver: { title: "6. What is the bicycle and micro-mobility infrastructure like near you?" },
        options: [
            { val: "overlord", ado: "Segregated Networks: Protected, interconnected cycle lanes", car: "Segregated Networks: Protected, interconnected cycle lanes" },
            { val: "crusader", ado: "High-Friction Corridors: Shared painted lane on high-speed roadways", car: "High-Friction Corridors: Shared painted lane on high-speed roadways" },
            { val: "gladiator", ado: "Non-Existent: Cycling introduces unacceptable physical vulnerability", car: "Non-Existent: Cycling is too dangerous for an adolescent" },
            { val: "dj", ado: "Not Applicable: I do not observe infrastructure from inside private vehicles", car: "Not Applicable: I mostly drive, so I do not observe cycle lanes" }
        ]
    },
    {
        id: "q7",
        category: "WP1: Built Environment & Walkability",
        adolescent: { title: "7. How close is the nearest public transport stop from your front door?" },
        caregiver: { title: "7. How close is the nearest public transport stop from your front door?" },
        options: [
            { val: "overlord", ado: "High Proximity: Less than a 5-minute walk with high frequency", car: "High Proximity: Less than a 5-minute walk with high frequency" },
            { val: "gladiator", ado: "Low Reliability: Within a 10-minute walk, but service is infrequent", car: "Low Reliability: Within a 10-minute walk, but service is infrequent" },
            { val: "crusader", ado: "Topographical Barrier: Close, but requires climbing steep hills/stairs", car: "Topographical Barrier: Close, but requires climbing steep hills/stairs" },
            { val: "dj", ado: "Deficient Accessibility: Far enough away that walking is impractical", car: "Deficient Accessibility: Far enough away that walking is impractical" }
        ]
    },
    {
        id: "q8",
        category: "WP1: Built Environment & Walkability",
        adolescent: { title: "8. Are there dedicated, safe spaces to hang out with friends within a 15-minute walk?" },
        caregiver: { title: "8. Are there dedicated, safe spaces for youth to hang out within a 15-minute walk?" },
        options: [
            { val: "overlord", ado: "Adequate Provision: Plentiful public parks, plazas, or open squares", car: "Adequate Provision: Plentiful public parks, plazas, or open squares" },
            { val: "crusader", ado: "Insecure Access: Spaces exist but require crossing high-speed traffic", car: "Insecure Access: Spaces exist but require crossing high-speed traffic" },
            { val: "gladiator", ado: "Spatial Deficit: Mostly residential blocks and vehicle parking lots", car: "Spatial Deficit: Mostly residential blocks and vehicle parking lots" },
            { val: "dj", ado: "Socio-Spatial Exclusion: We must travel long distances by car to co-locate", car: "Socio-Spatial Exclusion: I must drive them long distances to socialize" }
        ]
    },
    {
        id: "q9",
        category: "WP3: Perceptual Safety & Risk Dynamics",
        adolescent: { title: "9. When your parents or guardians express worry about your urban travel, it is usually about:" },
        caregiver: { title: "9. When you express worry about the adolescent's urban travel, it is usually about:" },
        options: [
            { val: "crusader", ado: "Road Safety: High-speed traffic and dangerous pedestrian crosswalks", car: "Road Safety: High-speed traffic and dangerous pedestrian crosswalks" },
            { val: "gladiator", ado: "Social Vulnerability: Suspicious characters, dark zones, or crime", car: "Social Vulnerability: Suspicious characters, dark zones, or crime" },
            { val: "overlord", ado: "Negligible Anxiety: They trust my expert spatial navigation skills", car: "Negligible Anxiety: I trust their expert spatial navigation skills" },
            { val: "dj", ado: "Absolute Mitigation: They drop me off directly at the destination entry", car: "Absolute Mitigation: I just drop them off directly to avoid any risk" }
        ]
    },
    {
        id: "q10",
        category: "WP3: Perceptual Safety & Risk Dynamics",
        adolescent: { title: "10. If you have to travel late at night, how safe does your environment feel?" },
        caregiver: { title: "10. If the adolescent has to travel late at night, how safe does the environment feel to you?" },
        options: [
            { val: "overlord", ado: "Secure: Well-lit arterial streets with active eyes on the street", car: "Secure: Well-lit arterial streets with active eyes on the street" },
            { val: "gladiator", ado: "Insecure: Dark alleys, blind spots, and zero pedestrian activation", car: "Insecure: Dark alleys, blind spots, and zero pedestrian activation" },
            { val: "crusader", ado: "Velocity-Dependent: Fine as long as I am moving quickly on micro-mobility", car: "Velocity-Dependent: Fine as long as they are moving quickly on a bike" },
            { val: "dj", ado: "Restricted: I am never outdoors late unless transported by an adult", car: "Restricted: I never allow them outdoors late unless I transport them" }
        ]
    },
    {
        id: "q11",
        category: "WP3: Perceptual Safety & Risk Dynamics",
        adolescent: { title: "11. How do you perceive the overall speed and behavior of car traffic near your home?" },
        caregiver: { title: "11. How do you perceive the overall speed and behavior of car traffic near your home?" },
        options: [
            { val: "crusader", ado: "Aggressive: Vehicles exceed speed limits with low pedestrian yielding", car: "Aggressive: Vehicles exceed speed limits; dangerous for youth" },
            { val: "overlord", ado: "Calmed: Traffic flows slowly, quietly, or is fully segregated from paths", car: "Calmed: Traffic flows slowly, quietly, or is fully segregated" },
            { val: "gladiator", ado: "Structural Disregard: Vehicles park illegally, blocking sidewalk visibility", car: "Structural Disregard: Vehicles park illegally, creating blind spots" },
            { val: "dj", ado: "Inconsequential: Traffic represents a systemic delay inside a vehicle", car: "Inconsequential: It mostly just delays my driving commute" }
        ]
    },
    {
        id: "q12",
        category: "WP3: Perceptual Safety & Risk Dynamics",
        adolescent: { title: "12. Do you feel that your neighborhood community looks out for its youth?" },
        caregiver: { title: "12. Do you feel that your neighborhood community looks out for its youth?" },
        options: [
            { val: "overlord", ado: "Social Cohesion: Local shopkeepers and neighbors recognize and support me", car: "Social Cohesion: Neighbors and shopkeepers recognize and support them" },
            { val: "crusader", ado: "Social Indifference: Passersby pay no attention to active street dynamics", car: "Social Indifference: Passersby pay no attention to youths on the street" },
            { val: "gladiator", ado: "Hostile Architecture: Security presence or spatial layout discourages lingering", car: "Hostile Architecture: Security and layout discourage kids from lingering" },
            { val: "dj", ado: "Disconnection: I maintain zero interaction with local street communities", car: "Disconnection: We maintain zero interaction with local street communities" }
        ]
    },
    {
        id: "q13",
        category: "WP4: Socio-Spatial Barriers & Equity",
        adolescent: { title: "13. What is the single biggest barrier restricting your daily travel freedom?" },
        caregiver: { title: "13. What is the single biggest barrier restricting the adolescent's daily travel freedom?" },
        options: [
            { val: "overlord", ado: "Transit Failure: Unreliable scheduling, ghost buses, and delays", car: "Transit Failure: Unreliable scheduling, ghost buses, and delays" },
            { val: "crusader", ado: "Topographical Friction: Extreme slopes, staircases, and physical fatigue", car: "Topographical Friction: Extreme slopes, staircases, and physical fatigue" },
            { val: "gladiator", ado: "Car Dominance: Absolute allocation of spatial design to private vehicles", car: "Car Dominance: Complete lack of safe infrastructure due to cars" },
            { val: "dj", ado: "Socioeconomic Restraint: Cost of fares or coordination constraints", car: "Coordination Restraint: Finding the time/money to drive them everywhere" }
        ]
    },
    {
        id: "q14",
        category: "WP4: Socio-Spatial Barriers & Equity",
        adolescent: { title: "14. If you choose to travel somewhere without using a car, how do you feel you are viewed?" },
        caregiver: { title: "14. If the adolescent travels somewhere without a car, how do you feel they are viewed?" },
        options: [
            { val: "overlord", ado: "Validated: Recognized as utilizing efficient, sustainable transit", car: "Validated: Recognized as utilizing efficient, sustainable transit" },
            { val: "dj", ado: "Stigmatized: Perceived as lacking access to alternative private options", car: "Stigmatized: Perceived as lacking parental support or private options" },
            { val: "crusader", ado: "Systemically Invisible: Overlooked by urban and transport design frameworks", car: "Systemically Invisible: Overlooked by urban planners" },
            { val: "gladiator", ado: "Vulnerable: Exposed as a moving target for vehicular traffic", car: "Vulnerable: Exposed as a fragile target amidst heavy traffic" }
        ]
    },
    {
        id: "q15",
        category: "WP4: Socio-Spatial Barriers & Equity",
        adolescent: { title: "15. How much does your physical geographic location impact your access to activities?" },
        caregiver: { title: "15. How much does your geographic location impact the adolescent's access to activities?" },
        options: [
            { val: "overlord", ado: "No Impact: Central residency grants frictionless urban accessibility", car: "No Impact: Central residency grants frictionless accessibility" },
            { val: "gladiator", ado: "High Impact: Peripheral location results in long, exhausting travel times", car: "High Impact: Peripheral location results in exhausting travel times" },
            { val: "crusader", ado: "Moderate Impact: Reachable destinations but requires high physical exertion", car: "Moderate Impact: Reachable, but requires high physical exertion from them" },
            { val: "dj", ado: "Neutralized: Private transit assets scale to match my spatial requirements", car: "Neutralized: I just drive them wherever they need to go, regardless of distance" }
        ]
    },
    {
        id: "q16",
        category: "WP4: Socio-Spatial Barriers & Equity",
        adolescent: { title: "16. When you spot a car parked completely illegally over a crosswalk or pavement, your reaction is:" },
        caregiver: { title: "16. When you spot a car parked illegally over a crosswalk, your reaction is:" },
        options: [
            { val: "gladiator", ado: "Habituation: Minor irritation; a daily baseline I bypass blindly", car: "Habituation: Minor irritation; a daily baseline we bypass blindly" },
            { val: "crusader", ado: "Civic Friction: Frustration; a clear failure of enforcement and design", car: "Civic Friction: Frustration; it puts kids in danger" },
            { val: "overlord", ado: "Analytical: Reviewing how the physical infrastructure permitted this failure", car: "Analytical: Reviewing how the infrastructure permitted this failure" },
            { val: "dj", ado: "Unobserved: The vehicle obstruction goes unnoticed from inside a car", car: "Unobserved: I am usually in a car myself, so I don't notice" }
        ]
    }
];

document.addEventListener('DOMContentLoaded', () => {

    // --- State Management ---
    let currentTrack = null; // 'adolescent' or 'caregiver'
    let currentStep = 0;
    const totalSteps = 17; // 0=Welcome, 1-16=Questions, 17=Auth Wall (18 cards total)
    const answers = {};
    const cards = [];

    // --- DOM Elements ---
    const grid = document.getElementById('assessment-grid');
    const welcomeCard = document.getElementById('card-welcome');
    const authCard = document.getElementById('card-auth');
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');

    // Make gender "other" input appear
    window.toggleGenderOther = (selectObj) => {
        const otherInput = document.getElementById('user-gender-other');
        if (selectObj.value === "Prefer to self-describe") {
            otherInput.style.display = "block";
        } else {
            otherInput.style.display = "none";
        }
    };

    // --- App Injection Engine ---
    window.startAssessment = (track) => {
        currentTrack = track;
        
        // Remove existing injected cards if any (for safety)
        document.querySelectorAll('.injected-q').forEach(e => e.remove());

        // Generate the 16 cards dynamically
        questionBank.forEach((q, index) => {
            const stepNum = index + 1;
            const titleText = currentTrack === 'adolescent' ? q.adolescent.title : q.caregiver.title;
            
            const optionsHTML = q.options.map(opt => `
                <div class="segment-option" data-q="${q.id}" data-value="${opt.val}">
                    <div class="segment-indicator"></div>
                    <span>${currentTrack === 'adolescent' ? opt.ado : opt.car}</span>
                </div>
            `).join('');

            const cardHTML = `
                <article class="question-card injected-q" id="card-${q.id}">
                    <h2 class="question-title">${titleText}</h2>
                    <div class="segment-control">
                        ${optionsHTML}
                    </div>
                    <div class="card-footer-actions">
                        <button class="back-btn" onclick="prevQuestion(${stepNum - 1})"><i class="fa-solid fa-arrow-left"></i> Back</button>
                        <button class="next-btn" onclick="nextQuestion(${stepNum + 1})">Next <i class="fa-solid fa-arrow-right"></i></button>
                    </div>
                </article>
            `;
            
            // Insert right before auth wall
            authCard.insertAdjacentHTML('beforebegin', cardHTML);
        });

        // Re-bind listeners for the new injected segment options
        document.querySelectorAll('.segment-option').forEach(opt => {
            opt.addEventListener('click', () => {
                const qId = opt.dataset.q;
                const siblings = document.querySelectorAll(`.segment-option[data-q="${qId}"]`);
                siblings.forEach(o => o.classList.remove('selected'));
                opt.classList.add('selected');
                answers[qId] = opt.dataset.value;
                updateSidebar();
            });
        });

        // Refresh cards array
        cards.length = 0;
        cards.push(welcomeCard, ...document.querySelectorAll('.injected-q'), authCard);

        // Move to first question
        nextQuestion(1);
    };

    window.nextQuestion = (stepIndex) => {
        // Validation: Ensure current question is answered before proceeding
        if (currentStep >= 1 && currentStep <= 16 && !answers["q" + currentStep]) {
            alert("Please select an answer before proceeding.");
            return;
        }

        if (stepIndex <= totalSteps) {
            cards[currentStep].classList.remove('active');
            currentStep = stepIndex;
            
            setTimeout(() => {
                cards[currentStep].classList.add('active');
            }, 50); 
            
            updateProgress();
            updateSidebar();
        }
    };

    window.prevQuestion = (stepIndex) => {
        if (stepIndex >= 0) {
            cards[currentStep].classList.remove('active');
            currentStep = stepIndex;
            
            setTimeout(() => {
                cards[currentStep].classList.add('active');
            }, 50);
            
            updateProgress();
        }
    };

    const updateProgress = () => {
        const percentage = ((currentStep) / totalSteps) * 100;
        progressBar.style.width = `${percentage}%`;
        
        let title = "Dimension: Unknown";
        if (currentStep === 0) title = "Welcome";
        else if (currentStep <= 4) title = "WP2: Modal Split & Spatial Autonomy";
        else if (currentStep <= 8) title = "WP1: Built Environment & Walkability";
        else if (currentStep <= 12) title = "WP3: Perceptual Safety & Risk Dynamics";
        else if (currentStep <= 16) title = "WP4: Socio-Spatial Barriers & Equity";
        else title = "Finalizing Assessment";
        
        progressText.innerText = title;
    };

    // --- Gamification Sidebar Updates ---
    const badgeName = document.getElementById('current-badge');
    const badgeStatus = document.querySelector('.badge-status');
    const statBars = {
        wp1: document.getElementById('stat-wp1'),
        wp2: document.getElementById('stat-wp2'),
        wp3: document.getElementById('stat-wp3'),
        wp4: document.getElementById('stat-wp4')
    };
    
    const updateSidebar = () => {
        if (currentStep === 0) return;

        // Update Stats
        let wp1Count = 0, wp2Count = 0, wp3Count = 0, wp4Count = 0;
        for (let i = 1; i <= 4; i++) if (answers["q" + i]) wp2Count++; 
        for (let i = 5; i <= 8; i++) if (answers["q" + i]) wp1Count++; 
        for (let i = 9; i <= 12; i++) if (answers["q" + i]) wp3Count++; 
        for (let i = 13; i <= 16; i++) if (answers["q" + i]) wp4Count++; 
        
        statBars.wp2.style.width = `${(wp2Count / 4) * 100}%`;
        statBars.wp1.style.width = `${(wp1Count / 4) * 100}%`;
        statBars.wp3.style.width = `${(wp3Count / 4) * 100}%`;
        statBars.wp4.style.width = `${(wp4Count / 4) * 100}%`;

        // Calculate archetype
        const counts = { crusader: 0, overlord: 0, dj: 0, gladiator: 0 };
        let totalAnswered = 0;
        for (let i = 1; i <= 16; i++) {
            if (answers["q" + i]) {
                counts[answers["q" + i]]++;
                totalAnswered++;
            }
        }

        if (totalAnswered > 0) {
            badgeStatus.innerText = "CALCULATING PROFILE...";
            badgeStatus.style.color = "#00E5FF";
            
            let dominant = "dj";
            let max = -1;
            for (const [key, val] of Object.entries(counts)) {
                if (val > max) { max = val; dominant = key; }
            }
            
            // Adjust names slightly for caregivers vs adolescents
            const isCaregiver = (currentTrack === 'caregiver');

            if (dominant === 'dj') {
                badgeName.innerText = isCaregiver ? "Motorized Escort" : "Motorized Dependent";
                document.querySelector('.badge-icon i').className = "fa-solid fa-car-side";
            } else if (dominant === 'gladiator') {
                badgeName.innerText = isCaregiver ? "Protective Navigator" : "Friction Survivor";
                document.querySelector('.badge-icon i').className = "fa-solid fa-shield-halved";
            } else if (dominant === 'crusader') {
                badgeName.innerText = isCaregiver ? "Active Advocate" : "Active Micromobility";
                document.querySelector('.badge-icon i').className = "fa-solid fa-bicycle";
            } else if (dominant === 'overlord') {
                badgeName.innerText = isCaregiver ? "Transit Coordinator" : "Transit Master";
                document.querySelector('.badge-icon i').className = "fa-solid fa-train-tram";
            }
        }
    };

    window.finishAssessment = () => {
        const emailInput = document.getElementById('user-email');
        const ageInput = document.getElementById('user-age');
        const postcodeInput = document.getElementById('user-postcode');
        const genderSelect = document.getElementById('user-gender');
        const genderOther = document.getElementById('user-gender-other');
        const gdprConsent = document.getElementById('gdpr-consent');

        for (let i = 1; i <= 16; i++) {
            if (!answers["q" + i]) {
                alert(`Please complete Question ${i} before submitting.`);
                cards[currentStep].classList.remove('active');
                currentStep = i;
                cards[currentStep].classList.add('active');
                updateProgress();
                return;
            }
        }

        // Reset borders
        emailInput.style.borderColor = "rgba(255,255,255,0.1)";
        ageInput.style.borderColor = "rgba(255,255,255,0.1)";
        postcodeInput.style.borderColor = "rgba(255,255,255,0.1)";
        genderSelect.style.borderColor = "rgba(255,255,255,0.1)";
        genderOther.style.borderColor = "rgba(255,255,255,0.1)";

        let hasError = false;

        if (emailInput.value.trim() === "") { emailInput.style.borderColor = "#FF4444"; hasError = true; }
        if (ageInput.value.trim() === "") { ageInput.style.borderColor = "#FF4444"; hasError = true; }
        if (postcodeInput.value.trim() === "") { postcodeInput.style.borderColor = "#FF4444"; hasError = true; }
        
        let finalGender = genderSelect.value;
        if (finalGender === "") {
            genderSelect.style.borderColor = "#FF4444";
            hasError = true;
        } else if (finalGender === "Prefer to self-describe") {
            if (genderOther.value.trim() === "") {
                genderOther.style.borderColor = "#FF4444";
                hasError = true;
            } else {
                finalGender = genderOther.value.trim();
            }
        }

        if (hasError) {
            alert("Participant demographics (Email, Age, Postcode, Gender) are required to map living lab data.");
            return;
        }

        if (!gdprConsent.checked) {
            alert("GDPR Compliance: You must explicitly consent to the data processing agreement before proceeding.");
            return;
        }

        const summaryHTML = `
            <div style="margin-bottom: 15px;">
                <span style="color: #00E5FF; font-weight: 600;">Participant Identity Linked:</span>
            </div>
            <div><i class="fa-solid fa-users" style="width: 20px; color: #94A3B8;"></i> Track: <span style="color:#fff">${currentTrack.toUpperCase()}</span></div>
            <div><i class="fa-solid fa-envelope" style="width: 20px; color: #94A3B8;"></i> ${emailInput.value}</div>
            <div><i class="fa-solid fa-cake-candles" style="width: 20px; color: #94A3B8;"></i> Age: ${ageInput.value}</div>
            <div><i class="fa-solid fa-location-dot" style="width: 20px; color: #94A3B8;"></i> Postcode: ${postcodeInput.value}</div>
            <div><i class="fa-solid fa-venus-mars" style="width: 20px; color: #94A3B8;"></i> Gender: ${finalGender}</div>
            <div style="margin-top: 10px; color: #00FFCC;"><i class="fa-solid fa-shield-check" style="width: 20px;"></i> GDPR Consent: Explicitly Granted</div>
            <div class="modal-highlight">Archetype: <span style="color: #FFC107;">${badgeName.innerText}</span></div>
        `;

        document.getElementById('modal-content').innerHTML = summaryHTML;
        document.getElementById('success-modal').classList.add('show');
    };

    window.closeModal = () => {
        document.getElementById('success-modal').classList.remove('show');
    };
});
