🌦️ Weatherly

Weatherly is a responsive and user-friendly web application that provides real-time weather updates and a 5-day forecast for any city in the world. It uses the OpenWeatherMap API to fetch accurate and up-to-date meteorological data.
Built entirely with HTML, CSS, and JavaScript, Weatherly focuses on simplicity, performance, and a visually dynamic experience that adapts to Real-Time(current) weather conditions.

✨ Key Features
🌍 1. Real-Time Weather Data

Displays live temperature, weather conditions, humidity, wind speed, and pressure.

Fetches data from the OpenWeatherMap API every time a new city is searched.

📅 2. 5-Day Forecast

Provides weather predictions for the next five days.

Each forecast includes temperature, weather icons, and descriptive text.

📍 3. Location Detection

Uses the browser’s Geolocation API to automatically detect the user’s current city.

Fetches weather data for the detected coordinates if permission is granted.

🎨 4. Dynamic UI

Backgrounds, themes, and icons automatically adjust based on weather type (sunny, cloudy, rainy, etc.).

Smooth transitions between conditions for a better visual experience.

📱 5. Responsive Design

Fully optimized for mobile, tablet, and desktop screens.

Uses flexible layouts and media queries for a consistent experience across devices.

⚠️ 6. Error Handling

Alerts the user for:

Invalid or misspelled city names.

🧰 Tech Stack
Layer	Technology
Frontend	HTML5, CSS3, JavaScript (ES6)
API	OpenWeatherMap API

Icons	OpenWeatherMap Icons / Custom SVGs
Deployment	GitHub Pages (optional)
Tools	VS Code, Git, Browser DevTools

🧩 Recommended VS Code Extensions

If you’re using Visual Studio Code, these extensions will make development and debugging smoother:

Extension	Purpose
Live Server (by Ritwick Dey)	Instantly launches a local development server and auto-reloads the browser when you save files.
Prettier – Code Formatter	Keeps your HTML, CSS, and JS code neat and consistent.
ESLint	Identifies and fixes JavaScript syntax and logic issues in real time.
HTML CSS Support	Provides intelligent CSS class and ID suggestions while editing HTML.
Auto Rename Tag	Automatically renames paired HTML tags when one is edited.
IntelliSense for CSS Class Names in HTML	Autocompletes class names defined in your CSS files.
Path Intellisense	Autocompletes filenames and paths as you type.
Color Highlight	Highlights color codes (hex, rgb, hsl) directly in your CSS and JS.
GitLens	Adds powerful Git insights and inline blame annotations.
Thunder Client (optional)	Lightweight REST client for testing API calls directly inside VS Code.

⚙️ Installation & Setup

Follow these simple steps to run Weatherly on your local machine:

1. Clone the Repository
git clone https://github.com/theja38/Weatherly.git

2. Navigate to the Project Directory
   
cd Weatherly

4. Add Your OpenWeatherMap API Key

Open the script.js file.

Locate the variable that stores the API key:

const apiKey = "YOUR_API_KEY";

Replace "YOUR_API_KEY" with your personal key from OpenWeatherMap
.

4. Run the App

Simply open the index.html file in any modern browser.
No server setup is required since it’s a client-side application.

Network or API errors.

Missing API key or expired key.

🗂️ Folder Structure
Weatherly/
│
├── index.html           # Main HTML file
├── style.css            # Styling for the app
├── script.js            # Core JavaScript logic
├── icons/               # Weather icons and visual assets
├── screenshots/         # App preview images
└── README.md            # Project documentation

🖼️ Screenshots
<img width="1920" height="1080" alt="Screenshot 2025-10-29 220040" src="https://github.com/user-attachments/assets/ade920fa-3905-4eca-be26-c88cd5a377f8" />
<img width="1920" height="1080" alt="Screenshot 2025-10-29 220105" src="https://github.com/user-attachments/assets/c530ee90-2a54-494d-9062-4cd79768266e" />
<img width="1920" height="1080" alt="Screenshot 2025-10-29 220058" src="https://github.com/user-attachments/assets/442f7e88-a18d-49a1-ba7c-eddd8164c6bb" />

🔮 Future Enhancements

Planned improvements include:

🌡️ Temperature unit toggle (°C ↔ °F)

⏰ Hourly forecast display

🕶️ Light/Dark mode theme

📊 Weather trend charts

📍 Saved city list

🌈 Animated weather backgrounds

🧠 Learning Goals

This project demonstrates:

API integration using fetch() in JavaScript

DOM manipulation and event handling

Responsive web design using media queries

Error handling and user feedback

Real-time data rendering without page reloads

📜 License

This project is licensed under the MIT License — free to use, modify, and distribute with attribution.






