import * as tshirtService from '../services/tshirt.service.js';

export function getAll(req, res) {
    res.json(tshirtService.getAll(req.query));
}

export function getById(req, res) {
    const obtainedTshirt = tshirtService.getById(req.params.id);

    // If undefined is received from service, return 404.
    if (!obtainedTshirt) return res.status(404).json({ message: "Could not find entered ID." });
    
    res.json(obtainedTshirt);
}