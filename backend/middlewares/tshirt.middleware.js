// Validate HTTP request parameters for T-shirts before processing.

export function validateRequest(req, res, next) {
    const validSortOptions = ["price", "name"];
    const validOrderOptions = ["asc", "desc", "dec"];       // "dec" allowed as a common typo.

    // Check and clean 'sort' parameter.
    if (req.query.sort) {
        const cleanString = req.query.sort.toLowerCase();

        // If option isn't recognized, return Error 400 Bad Request.
        if (!validSortOptions.includes(cleanString)) {
            return res.status(400).json({ error: "Unrecognized sort option." });
        }

        // If valid, keep parsed text.
        req.query.sort = cleanString;
    }

    // Check and clean 'order parameter.
    if (req.query.order) {
        const cleanString = req.query.order.toLowerCase();

        if (!validOrderOptions.includes(cleanString)) {
            return res.status(400).json({ error: "Unrecognized order direction." });
        }

        // If typo option was used, replace it and keep parsed text.
        req.query.order = cleanString === "dec" ? "desc" : cleanString;
    }

    // Lowercase remaining necessary parameters to deliver a clean request to service.
    if (req.query.color) req.query.color = req.query.color.toLowerCase();
    if (req.query.tag) req.query.tag = req.query.tag.toLowerCase();
    if (req.query.q) req.query.q = req.query.q.toLowerCase();
    
    // If everything is correct, pass control to controller.
    next()
}