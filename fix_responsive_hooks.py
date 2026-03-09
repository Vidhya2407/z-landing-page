#!/usr/bin/env python3
import re
import os

def add_responsive_hooks_to_component(component_text):
    """Add responsive hooks to a single component if they're missing"""
    
    # Check if component already has the hooks
    if 'const [isMobile, setIsMobile]' in component_text:
        return component_text
    
    # Check if component uses isMobile/isTablet in styles (meaning it needs the hooks)
    if 'isMobile' not in component_text and 'isTablet' not in component_text:
        return component_text
    
    # Pattern: Insert responsive hooks after language hook
    pattern = r'(const \w+ = \(\) => \{)\n(  (?:const \[ref, isVisible\] = useScrollAnimation\(\);)?\n?)?(  const \{ language \} = useLanguage\(\);)'
    
    def replacement(match):
        opening = match.group(1)
        ref_line = match.group(2) if match.group(2) else ''
        lang_line = match.group(3)
        
        return f'''{opening}
{ref_line}{lang_line}
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth > 768 && window.innerWidth <= 1024);'''
    
    result = re.sub(pattern, replacement, component_text, count=1)
    
    # If no language hook found, try inserting after ref hook
    if result == component_text:
        pattern2 = r'(const \w+ = \(\) => \{)\n(  const \[ref, isVisible\] = useScrollAnimation\(\);)'
        def replacement2(match):
            opening = match.group(1)
            ref_line = match.group(2)
            
            return f'''{opening}
  {ref_line}
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth > 768 && window.innerWidth <= 1024);'''
        
        result = re.sub(pattern2, replacement2, component_text, count=1)
    
    # Add useEffect for resize handling if hooks were added
    if result != component_text and 'handleResize' not in result:
        # Find location to insert useEffect (after useTheme try-catch or before const t =)
        
        # Pattern 1: After useTheme try-catch
        effect_pattern = r'(  try \{[^}]+theme = themeContext\.theme;[^}]+\} catch \(e\) \{\})'
        effect_replacement = r'''\1

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      setIsTablet(window.innerWidth > 768 && window.innerWidth <= 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);'''
        
        result = re.sub(effect_pattern, effect_replacement, result, count=1)
        
        # Pattern 2: If no try-catch, insert before const t =
        if 'handleResize' not in result:
            effect_pattern2 = r'(  let theme = \'light\';[^\n]+\n)'
            effect_replacement2 = r'''\1
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      setIsTablet(window.innerWidth > 768 && window.innerWidth <= 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

'''
            result = re.sub(effect_pattern2, effect_replacement2, result, count=1)
    
    return result

def process_file(filepath):
    """Process a single file to add responsive hooks to all components"""
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        
        # Split by component boundaries
        # Match component functions
        component_pattern = r'(const \w+ = \(\) => \{(?:(?!^const \w+ = \(\) => \{).)+?\n\};)'
        
        components = re.findall(component_pattern, content, re.MULTILINE | re.DOTALL)
        
        for component in components:
            # Skip useScrollAnimation
            if 'useScrollAnimation' in component[:50]:
                continue
            
            updated_component = add_responsive_hooks_to_component(component)
            if updated_component != component:
                content = content.replace(component, updated_component, 1)
        
        # Write if changes were made
        if content != original_content:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"[OK] {os.path.basename(filepath)} - Added responsive hooks")
            return True
        else:
            print(f"[--] {os.path.basename(filepath)} - No changes needed")
            return False
    except Exception as e:
        print(f"[ERROR] {os.path.basename(filepath)} - {str(e)}")
        return False

def main():
    base_path = r'c:\Users\rajes\.zencoder'
    files_to_process = ['About.jsx', 'Contact.jsx']
    
    print("Adding responsive hooks to all components...")
    print("=" * 50)
    
    updated_count = 0
    for filename in files_to_process:
        filepath = os.path.join(base_path, filename)
        if os.path.exists(filepath):
            if process_file(filepath):
                updated_count += 1
        else:
            print(f"[NOT FOUND] {filename}")
    
    print("=" * 50)
    print(f"Updated {updated_count} files")

if __name__ == '__main__':
    main()
