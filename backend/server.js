import express from "express";                                          // Import Express from modules in package-lock.json
import cors from "cors";
import tshirtRoutes from './routes/tshirt.route.js'
import orderRoutes from './routes/order.route.js';


const app = express();                                                  // Instance Express app
const PORT = 3000;                                                      // Define listening port

app.use(cors());
app.use(express.json());

// Define base path routes.
app.use('/api/tshirts', tshirtRoutes);
app.use('/api/order', orderRoutes);

// Wake up server and listen on specified port.
app.listen(PORT, () => {
console.log(`Server running on http://localhost:${PORT}`);
});