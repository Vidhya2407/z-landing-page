$content = Get-Content 'Home.jsx' -Raw  
$content = $content -replace \"minHeight: '90vh'\", \"minHeight: '100vh'\"  
$content = $content -replace \"minHeight: '70vh'\", \"minHeight: '100vh'\"  
Set-Content 'Home.jsx' $content  
