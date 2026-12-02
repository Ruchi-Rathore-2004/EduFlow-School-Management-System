// Production builds always use Vercel's same-origin API proxy.
process.env.REACT_APP_BASE_URL = '/api';
require('react-scripts/scripts/build');