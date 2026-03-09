const fs = require('fs');  
const path = require('path');  
fs.writeFileSync('app/globals.css', '@tailwind base;\n@tailwind components;\n@tailwind utilities;');  
fs.writeFileSync('app/layout.tsx', \"import './globals.css';\nexport default function RootLayout({ children }: { children: React.ReactNode }) {\n  return (\n    ^<html lang=\\\"en\\\"^>\n      ^<body^>{children}^</body^>\n    ^</html^>\n  );\n}\");  
fs.writeFileSync('app/page.tsx', \"export default function Home() {\n  return ^<main^>^<h1^>Zero-Carbon Streaming Network^</h1^>^</main^>;\n}\");  
console.log('Files created successfully');  
