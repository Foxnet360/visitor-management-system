const API_BASE = 'http://localhost:3000/api';

document.getElementById('parseBtn').addEventListener('click', async () => {
    const scannedData = document.getElementById('scanner').value.trim();
    if (!scannedData) {
        showMessage('Please enter scanned data.', 'error');
        return;
    }

    const parsedData = parsePDF417(scannedData);
    if (!parsedData) {
        showMessage('Invalid PDF417 data format.', 'error');
        return;
    }

    // Fetch all visitors to check if exists
    try {
        const response = await fetch(`${API_BASE}/visitors`);
        if (!response.ok) throw new Error('Failed to fetch visitors');
        const visitors = await response.json();

        const existingVisitor = visitors.find(v => v.email === parsedData.email);

        const form = document.getElementById('checkinForm');
        const newFields = document.getElementById('newVisitorFields');
        const title = document.getElementById('formTitle');

        if (existingVisitor) {
            // Returning visitor
            title.textContent = 'Returning Visitor';
            newFields.style.display = 'none';
            document.getElementById('name').value = existingVisitor.name;
            document.getElementById('email').value = existingVisitor.email;
            document.getElementById('phone').value = existingVisitor.phone || '';
            document.getElementById('company').value = existingVisitor.company || '';
            form.dataset.visitorId = existingVisitor.id;
        } else {
            // New visitor
            title.textContent = 'New Visitor';
            newFields.style.display = 'block';
            document.getElementById('name').value = parsedData.name || '';
            document.getElementById('email').value = parsedData.email || '';
            document.getElementById('phone').value = parsedData.phone || '';
            document.getElementById('company').value = parsedData.company || '';
            form.dataset.visitorId = null;
        }

        document.getElementById('purpose').value = '';
        document.getElementById('visitorForm').classList.remove('hidden');
        showMessage('Data parsed successfully.', 'success');
    } catch (error) {
        console.error(error);
        showMessage('Error fetching visitors.', 'error');
    }
});

document.getElementById('checkinForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const form = e.target;
    const visitorId = form.dataset.visitorId;
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const company = document.getElementById('company').value;
    const purpose = document.getElementById('purpose').value;

    try {
        let finalVisitorId = visitorId;

        if (!visitorId) {
            // Create new visitor
            const createResponse = await fetch(`${API_BASE}/visitors`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, phone, company })
            });
            if (!createResponse.ok) {
                const error = await createResponse.json();
                throw new Error(error.error || 'Failed to create visitor');
            }
            const createData = await createResponse.json();
            finalVisitorId = createData.id;
        }

        // Check-in
        const checkinResponse = await fetch(`${API_BASE}/visits/check-in`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ visitor_id: finalVisitorId, purpose })
        });
        if (!checkinResponse.ok) {
            const error = await checkinResponse.json();
            throw new Error(error.error || 'Failed to check-in');
        }

        showMessage('Check-in successful!', 'success');
        form.reset();
        document.getElementById('visitorForm').classList.add('hidden');
    } catch (error) {
        console.error(error);
        showMessage(error.message, 'error');
    }
});

function parsePDF417(data) {
    // Assume format: "Name:John Doe;Email:john@example.com;Phone:1234567890;Company:ABC"
    const pairs = data.split(';');
    const result = {};
    pairs.forEach(pair => {
        const [key, value] = pair.split(':');
        if (key && value) {
            result[key.trim().toLowerCase()] = value.trim();
        }
    });
    return result.name && result.email ? result : null;
}

function showMessage(text, type) {
    const msg = document.getElementById('message');
    msg.textContent = text;
    msg.className = `block p-4 rounded-md ${type === 'error' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`;
    setTimeout(() => msg.classList.add('hidden'), 5000);
}