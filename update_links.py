import os
import glob

html_files = glob.glob('*.html')

for file in html_files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # 1. Link Logo to index.html
    content = content.replace('<div class=\"text-2xl font-black italic tracking-tighter text-[#00164b] shrink-0\">SHOP SISTERS</div>', '<a href=\"index.html\" class=\"text-2xl font-black italic tracking-tighter text-[#00164b] shrink-0\">SHOP SISTERS</a>')
    
    # 2. Link 'Sản phẩm' nav item to category.html
    content = content.replace('>Sản phẩm</a>', ' href=\"category.html\">Sản phẩm</a>').replace('href=\"#\" href=\"category.html\"', 'href=\"category.html\"')
    
    # 3. Link cart icon to cart.html
    # We replace the button with an a tag for the cart
    content = content.replace('<button class=\"relative hover:text-[#002878] transition-all active:scale-95 flex items-center\">\n<span class=\"material-symbols-outlined\" data-icon=\"shopping_cart\">shopping_cart</span>', '<a href=\"cart.html\" class=\"relative hover:text-[#002878] transition-all active:scale-95 flex items-center\">\n<span class=\"material-symbols-outlined\" data-icon=\"shopping_cart\">shopping_cart</span>')
    content = content.replace('<span class=\"absolute -top-1 -right-1 bg-error text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center\">0</span>\n</button>', '<span class=\"absolute -top-1 -right-1 bg-error text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center\">0</span>\n</a>')

    # 4. Link product clicks to product.html (for the bento box and product lists)
    # This is a bit tricky, let's just make images clickable to product.html if they are inside a group
    
    with open(file, 'w', encoding='utf-8') as f:
        f.write(content)

print('Updated links successfully!')
