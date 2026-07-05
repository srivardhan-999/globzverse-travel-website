(function() {
        // simple output helper
        const out = document.getElementById('outputBox');
        function log(msg) {
            out.innerText = msg;
        }

        // wire all buttons to show a demo message (no real logic)
        const buttons = document.querySelectorAll('button');
        buttons.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const label = this.textContent.trim() || this.id || 'button';
                // get nearest input values for context
                const dest = document.getElementById('selectDest')?.value || '—';
                const actName = document.getElementById('activityName')?.value || '—';
                log(`[${label}]  |  destination: ${dest}  |  activity: ${actName}`);
            });
        });

        // extra: detect duplicate button shows a mock
        document.getElementById('detectDuplicateBtn')?.addEventListener('click', function(e) {
            e.preventDefault();
            const name = document.getElementById('dupCheckName')?.value || '?';
            log(`🔍 Duplicate check for "${name}" → no duplicates found (mock)`);
        });

        // delete destination mock
        document.getElementById('deleteDestinationBtn')?.addEventListener('click', function(e) {
            e.preventDefault();
            const name = document.getElementById('deleteDestName')?.value || '?';
            log(`❌ Deleting destination "${name}" (simulated)`);
        });

        // sort hotels mock
        document.getElementById('sortHotelsBtn')?.addEventListener('click', function(e) {
            e.preventDefault();
            const by = document.getElementById('sortHotelsBy')?.value || 'name';
            log(`🏨 Sorting hotels by: ${by} (mock)`);
        });

        // insert destination
        document.getElementById('insertDestinationBtn')?.addEventListener('click', function(e) {
            e.preventDefault();
            const name = document.getElementById('destName')?.value || 'unnamed';
            const desc = document.getElementById('destDesc')?.value || '';
            log(`📥 Insert destination: "${name}" | desc: ${desc.slice(0,30)}… (mock DB)`);
        });

        // add activity
        document.getElementById('addActivityBtn')?.addEventListener('click', function(e) {
            e.preventDefault();
            const type = document.getElementById('activityType')?.value || 'tourist';
            const name = document.getElementById('activityName')?.value || '—';
            const desc = document.getElementById('activityDesc')?.value || '';
            log(`➕ Add activity [${type}] : ${name} | ${desc}`);
        });

        // delete activity
        document.getElementById('deleteActivityBtn')?.addEventListener('click', function(e) {
            e.preventDefault();
            const id = document.getElementById('delActivityId')?.value || 'unknown';
            log(`🗑️ Delete activity: ${id}`);
        });

        // navigation steps
        document.getElementById('addStepBtn')?.addEventListener('click', function(e) {
            e.preventDefault();
            log(`➕ Add Step (mock)`);
        });
        document.getElementById('insertStepBtn')?.addEventListener('click', function(e) {
            e.preventDefault();
            const title = document.getElementById('stepTitle')?.value || '—';
            log(`📥 Insert Step: "${title}"`);
        });
        document.getElementById('deleteStepBtn')?.addEventListener('click', function(e) {
            e.preventDefault();
            const id = document.getElementById('stepId')?.value || '—';
            log(`🗑️ Delete Step ID: ${id}`);
        });
        document.getElementById('updateStepBtn')?.addEventListener('click', function(e) {
            e.preventDefault();
            const id = document.getElementById('stepId')?.value || '—';
            const title = document.getElementById('stepTitle')?.value || '—';
            log(`✏️ Update Step ${id} → "${title}"`);
        });
        document.getElementById('searchStepBtn')?.addEventListener('click', function(e) {
            e.preventDefault();
            const id = document.getElementById('stepId')?.value || '—';
            log(`🔍 Search by Step ID: ${id} → found (mock)`);
        });
        document.getElementById('displayStepsBtn')?.addEventListener('click', function(e) {
            e.preventDefault();
            log(`📋 Display Steps: [step1, step2, step3] (mock)`);
        });

        // extra info
        document.getElementById('extraInfoBtn')?.addEventListener('click', function(e) {
            e.preventDefault();
            const flight = document.getElementById('flightInfo')?.value || '—';
            const hotel = document.getElementById('hotelInfo')?.value || '—';
            log(`✈️ Flight: ${flight}  |  🏨 Hotel: ${hotel}`);
        });

        // select destination button
        document.getElementById('selectDestBtn')?.addEventListener('click', function(e) {
            e.preventDefault();
            const val = document.getElementById('selectDest')?.value || 'none';
            log(`📍 Selected destination: ${val}`);
        });
    })();