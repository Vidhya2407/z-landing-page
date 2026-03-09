#!/usr/bin/env python3
import re
import os

# Files that need responsive updates
FILES_TO_UPDATE = [
    'Investors.jsx',
    'About.jsx',
    'Contact.jsx',
    # Sub-pages
    'EnergyStreaming.jsx',
    'ProspectDelivery.jsx',
    'TechnologyAI.jsx',
    'TechnologyBlockchain.jsx',
    'TechnologyInfrastructure.jsx',
    'SustainabilityCommitment.jsx',
    'SustainabilityImpact.jsx',
    'SustainabilityPartners.jsx',
    'CreatorsProgram.jsx',
    'CreatorsResources.jsx',
    'InvestorsRelations.jsx',
    'InvestorsGrowth.jsx',
    'InvestorsGovernance.jsx',
    'PlatformPricing.jsx',
    'PlatformAPI.jsx',
    'PlatformFeatures.jsx',
]

def add_responsive_hooks(content):
    """Add responsive hooks to component functions"""
    
    # Pattern to match component function declarations (excluding useScrollAnimation)
    component_pattern = r'(const \w+ = \(\) => \{)\n(  const \{ language \} = useLanguage\(\);)'
    
    # Replacement with responsive hooks
    replacement = r'\1\n\2\n  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);\n  const [isTablet, setIsTablet] = useState(window.innerWidth > 768 && window.innerWidth <= 1024);'
    
    content = re.sub(component_pattern, replacement, content)
    
    # Add useEffect for resize handling after loaded useEffect or at appropriate location
    # Pattern: after setLoaded useEffect
    loaded_effect_pattern = r'(  useEffect\(\(\) => \{\n    setLoaded\(true\);\n  \}, \[\]\);)'
    resize_effect = r'\1\n\n  useEffect(() => {\n    const handleResize = () => {\n      setIsMobile(window.innerWidth <= 768);\n      setIsTablet(window.innerWidth > 768 && window.innerWidth <= 1024);\n    };\n    window.addEventListener(\'resize\', handleResize);\n    return () => window.removeEventListener(\'resize\', handleResize);\n  }, []);'
    
    content = re.sub(loaded_effect_pattern, resize_effect, content)
    
    return content

def update_style_properties(content):
    """Update hardcoded style values to use responsive variables"""
    
    # Update padding values
    content = re.sub(
        r"padding: '8rem 2rem 4rem'",
        r"padding: isMobile ? '6rem 1rem 3rem' : isTablet ? '7rem 1.5rem 3.5rem' : '8rem 2rem 4rem'",
        content
    )
    content = re.sub(
        r"padding: '6rem 2rem'",
        r"padding: isMobile ? '4rem 1.5rem' : isTablet ? '5rem 2rem' : '6rem 2rem'",
        content
    )
    content = re.sub(
        r"padding: '8rem 2rem'",
        r"padding: isMobile ? '4rem 1.5rem' : isTablet ? '6rem 2rem' : '8rem 2rem'",
        content
    )
    
    # Update maxWidth for content
    content = re.sub(
        r"maxWidth: '900px'",
        r"maxWidth: isMobile ? '100%' : isTablet ? '700px' : '900px'",
        content
    )
    content = re.sub(
        r"maxWidth: '800px'",
        r"maxWidth: isMobile ? '100%' : isTablet ? '700px' : '800px'",
        content
    )
    
    # Update fontSize for headlines (64px -> responsive)
    content = re.sub(
        r"fontSize: '64px'",
        r"fontSize: isMobile ? '36px' : isTablet ? '48px' : '64px'",
        content
    )
    
    # Update fontSize for titles (44px -> responsive)
    content = re.sub(
        r"fontSize: '44px'",
        r"fontSize: isMobile ? '32px' : isTablet ? '38px' : '44px'",
        content
    )
    
    # Update fontSize for titles (56px -> responsive)
    content = re.sub(
        r"fontSize: '56px'",
        r"fontSize: isMobile ? '32px' : isTablet ? '44px' : '56px'",
        content
    )
    
    # Update fontSize for subheadlines (21px -> responsive)
    content = re.sub(
        r"fontSize: '21px'",
        r"fontSize: isMobile ? '17px' : isTablet ? '19px' : '21px'",
        content
    )
    
    # Update fontSize for descriptions (19px -> responsive)  
    content = re.sub(
        r"fontSize: '19px'",
        r"fontSize: isMobile ? '17px' : '19px'",
        content
    )
    
    # Update fontSize for metrics (56px -> responsive)
    content = re.sub(
        r"fontSize: '56px'",
        r"fontSize: isMobile ? '40px' : isTablet ? '48px' : '56px'",
        content
    )
    
    # Update fontSize for labels (17px -> responsive)
    content = re.sub(
        r"fontSize: '17px'",
        r"fontSize: isMobile ? '15px' : '17px'",
        content
    )
    
    # Update grid templates
    content = re.sub(
        r"gridTemplateColumns: 'repeat\(3, 1fr\)'",
        r"gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)'",
        content
    )
    content = re.sub(
        r"gridTemplateColumns: 'repeat\(2, 1fr\)'",
        r"gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)'",
        content
    )
    content = re.sub(
        r"gridTemplateColumns: '1fr 1fr'",
        r"gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr'",
        content
    )
    
    # Update marginBottom values
    content = re.sub(
        r"marginBottom: '4rem'",
        r"marginBottom: isMobile ? '3rem' : '4rem'",
        content
    )
    
    # Update gap values
    content = re.sub(
        r"gap: '3rem'",
        r"gap: isMobile ? '2rem' : '3rem'",
        content
    )
    
    return content

def process_file(filepath):
    """Process a single file to make it responsive"""
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Check if already has responsive hooks
        if 'const [isMobile, setIsMobile]' in content:
            print(f"[SKIP] {os.path.basename(filepath)} - Already responsive")
            return False
        
        original_content = content
        
        # Add responsive hooks
        content = add_responsive_hooks(content)
        
        # Update style properties
        content = update_style_properties(content)
        
        # Only write if changes were made
        if content != original_content:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"[OK] {os.path.basename(filepath)} - Made responsive")
            return True
        else:
            print(f"[--] {os.path.basename(filepath)} - No changes needed")
            return False
    except Exception as e:
        print(f"[ERROR] {os.path.basename(filepath)} - Error: {e}")
        return False

def main():
    base_path = r'c:\Users\rajes\.zencoder'
    updated_count = 0
    
    print("Making files responsive...")
    print("=" * 50)
    
    for filename in FILES_TO_UPDATE:
        filepath = os.path.join(base_path, filename)
        if os.path.exists(filepath):
            if process_file(filepath):
                updated_count += 1
        else:
            print(f"[NOT FOUND] {filename} - File not found")
    
    print("=" * 50)
    print(f"Updated {updated_count} files")

if __name__ == '__main__':
    main()
