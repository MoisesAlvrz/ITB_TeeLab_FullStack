// Import T-shirt collection.
import { tshirtCollection } from "../data/tshirt.data.js";

// Find and return T-shirt in collection with matching ID.
export function getById(enteredId) {
    return tshirtCollection.find(tshirt => tshirt.id == enteredId);
}

// Return full collection or filtered collection.
export function getAll(query = {}) {
    // Store copy of data that can be worked on.
    let result = [...tshirtCollection];

    // Define filters (parameters already lowercased by middleware).
    if (query.size) {
        result = result.filter( tshirt => tshirt.sizes.includes(query.size) );
    }

    if (query.color) {
        // As T-shirt colors aren't stored in lowercase, comparison can't be made with includes().
        result = result.filter( tshirt =>
            tshirt.colors.some( color =>
                color.toLowerCase() === query.color)
        );
    }

    if (query.tag) {
        result = result.filter( tshirt => 
            tshirt.tags.some( tag => 
                tag.toLowerCase() === query.tag)
        );
    }

    if (query.q) {
        result = result.filter( tshirt =>
            tshirt.name.toLowerCase().includes(query.q) ||
            tshirt.description.toLowerCase().includes(query.q)
        );
    }

    // Define sorts
    if (query.sort) {
        const orderDirection = query.order
        
        switch (query.sort) {
            case "price":
                result.sort((a, b) => a.basePrice - b.basePrice);
                break;
            case "name":
                result.sort((a, b) => a.name.localeCompare(b.name));
                break;
        }

        if (orderDirection === "desc") {
            result.reverse();
        }
    }

    // Include pagination
    if (query.page) {
        const requestedLimit = parseInt(query.limit) || 8;      // Allow users to choose how many items to request, otherwise set to 5.
        const maxLimit = 30;                                    // Set max for returned items.
        const limit = Math.min(requestedLimit, maxLimit);       // Compare both numbers and pick smaller. 

        const page = parseInt(query.page) || 1;

        const startIndex = (page - 1) * limit;
        const endIndex = page * limit;

        result = result.slice(startIndex, endIndex);
    }

    return result
}