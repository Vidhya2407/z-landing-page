module.exports = {
  "content": [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  "theme": {
    "extend": {
      "colors": {
        "dark-base": "#0A0F18",
        "eco-green": "#00C9A7",
        "eco-green-dark": "#00A88E",
        "eco-green-med": "#00B89A",
        "eco-green-bright": "#00E5BA",
        "cyan-neon": "#00D9FF",
        "electric-blue": "#0080FF",
        "navy-deep": "#0D1B2A"
      },
      "backdropBlur": {
        "glass": "25px"
      },
      "animation": {
        "float": "float 6s ease-in-out infinite",
        "glow-pulse": "glow-pulse 3s ease-in-out infinite",
        "scale-in": "scale-in 0.5s ease-out"
      }
    }
  },
  "plugins": []
}