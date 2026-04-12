// Store base API URL
const baseApiUrl = "http://localhost:3000";

// ##### HTML CONSTRUCTION #####

// ## PRODUCTS VIEWER ##
// Select HTML element where products will be displayed.
const tshirtsViewer = document.getElementById("tshirtsViewer");

// Get set of T-Shirts using entered filters.
let controller; // Controller that keeps track of latest request.

async function getTshirts(filters = {}, page = 1) {

    if (controller) controller.abort()      // If there is a previous controller, cancel its request.

    controller = new AbortController();     // Create new controller for current request.

    const params = new URLSearchParams({
        ...filters,                         // Get all properties received through filters.
        page
    });

    const destinationUrl = `${baseApiUrl}/api/tshirts?${params}`

    try {
        const response = await fetch(destinationUrl, { signal: controller.signal });

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();
        return data;

    } catch (error) {

        // If error is due to aborted controller, skip.
        if (error.name === "AbortError") {
            return
        }
        
        console.error('Failed to fetch t-shirts:', error);
    }
}