const fs = require('fs');
const path = require('path');

const dir = __dirname;
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Link Logo to index.html
  content = content.replace(
    /<div[^>]*>SHOP SISTERS<\/div>/g, 
    (match) => {
      if (match.includes('text-[#00164b]')) {
        return `<a href="index.html" class="text-2xl font-black italic tracking-tighter text-[#00164b] shrink-0 hover:opacity-80 transition-opacity">SHOP SISTERS</a>`;
      }
      return match;
    }
  );

  // Link 'Sản phẩm' nav item to category.html
  content = content.replace(
    /<a[^>]*>Sản phẩm<\/a>/g,
    `<a class="text-[#00164b] border-b-2 border-[#fdd403] pb-1 hover:text-[#002878] transition-colors duration-300" href="category.html">Sản phẩm</a>`
  );

  // Link 'Thương hiệu' nav item to brands.html
  content = content.replace(
    /<a[^>]*>Thương hiệu<\/a>/g,
    `<a class="text-[#444651] hover:text-[#002878] transition-colors duration-300" href="brands.html">Thương hiệu</a>`
  );

  // Link 'Ưu đãi' nav item to offers.html
  content = content.replace(
    /<a[^>]*>Ưu đãi<\/a>/g,
    `<a class="text-[#444651] hover:text-[#002878] transition-colors duration-300" href="offers.html">Ưu đãi</a>`
  );

  // Link 'Cảm hứng' nav item to inspirations.html
  content = content.replace(
    /<a[^>]*>Cảm hứng<\/a>/g,
    `<a class="text-[#444651] hover:text-[#002878] transition-colors duration-300" href="inspirations.html">Cảm hứng</a>`
  );

  // Link shopping cart button
  content = content.replace(
    /<button class="relative hover:text-\[#002878\] transition-all active:scale-95 flex items-center">\s*<span class="material-symbols-outlined" data-icon="shopping_cart">shopping_cart<\/span>\s*<span class="absolute -top-1 -right-1 bg-error text-white text-\[10px\] font-bold rounded-full h-4 w-4 flex items-center justify-center">\d+<\/span>\s*<\/button>/g,
    `<a href="cart.html" class="relative hover:text-[#002878] transition-all active:scale-95 flex items-center"><span class="material-symbols-outlined" data-icon="shopping_cart">shopping_cart</span><span class="absolute -top-1 -right-1 bg-error text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">1</span></a>`
  );

  // Mua ngay
  content = content.replace(
    /<button class="primary-gradient text-white px-8 py-4 rounded-xl font-semibold hover:opacity-90 transition-all editorial-shadow">Mua Ngay<\/button>/g,
    `<a href="product.html" class="inline-block primary-gradient text-white px-8 py-4 rounded-xl font-semibold hover:opacity-90 transition-all editorial-shadow text-center">Mua Ngay</a>`
  );

  // Xem bộ sưu tập
  content = content.replace(
    /<button class="bg-white\/20 backdrop-blur-md border border-white\/30 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white\/30 transition-all">Xem Bộ Sưu Tập<\/button>/g,
    `<a href="category.html" class="inline-block bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/30 transition-all text-center">Xem Bộ Sưu Tập</a>`
  );

  fs.writeFileSync(filePath, content, 'utf8');
});

console.log('Successfully linked pages.');
