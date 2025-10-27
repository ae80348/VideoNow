// Use environment variables for API URL configuration
// For development: REACT_APP_API_URL is not set or defaults to localhost
// For production: Set REACT_APP_API_URL in your hosting platform's environment variables
const server = process.env.REACT_APP_API_URL || "http://localhost:8000";

export default server;