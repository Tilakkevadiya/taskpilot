import os
import glob
import re

base_dir = r"e:\22222 - Copy\project - Copy\src"
config_path = r"e:\22222 - Copy\project - Copy\src\config\api.js"

for filepath in glob.glob(f"{base_dir}/**/*.jsx", recursive=True) + glob.glob(f"{base_dir}/**/*.js", recursive=True):
    if filepath == config_path:
        continue
        
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    original_content = content
    
    # 1. Replace import.meta.env.VITE_API_URL || 'http://localhost:8080/api'
    content = content.replace("import.meta.env.VITE_API_URL || 'http://localhost:8080/api'", "`${API_BASE_URL}/api`")
    content = content.replace("import.meta.env.VITE_API_URL || \"http://localhost:8080/api\"", "`${API_BASE_URL}/api`")
    
    # 2. Replace 'http://localhost:8080/api...' strings
    content = re.sub(r"'http://localhost:8080(/[^']*)'", r"`${API_BASE_URL}\1`", content)
    content = re.sub(r'"http://localhost:8080([^"]*)"', r"`${API_BASE_URL}\1`", content)
    
    # 3. Replace inside template literals
    content = content.replace("http://localhost:8080", "${API_BASE_URL}")

    if content != original_content:
        # We need to add the import statement
        # Compute relative path
        file_dir = os.path.dirname(filepath)
        rel_path = os.path.relpath(os.path.dirname(config_path), file_dir)
        import_path = rel_path.replace('\\', '/') + "/api"
        if not import_path.startswith('.'):
            import_path = "./" + import_path
            
        import_stmt = f'import API_BASE_URL from "{import_path}";\n'
        
        # Check if already imported
        if "import API_BASE_URL" not in content:
            # Insert after the last import, or at the top
            lines = content.split('\n')
            insert_idx = 0
            for i, line in enumerate(lines):
                if line.startswith("import "):
                    insert_idx = i + 1
            lines.insert(insert_idx, import_stmt)
            content = '\n'.join(lines)
            
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated {filepath}")
