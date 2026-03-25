
document.addEventListener('DOMContentLoaded', () => {
  // Inject HTML & CSS
  document.head.insertAdjacentHTML('beforeend', `
<style>
  #ss-chatbot-container {
    font-family: 'Be Vietnam Pro', sans-serif;
  }
  .chatbot-slide-up {
    animation: slideUp 0.3s ease-out forwards;
  }
  @keyframes slideUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .typing-indicator span {
    display: inline-block;
    width: 6px;
    height: 6px;
    background-color: #60612b;
    border-radius: 50%;
    margin: 0 2px;
    animation: bounce 1.4s infinite ease-in-out both;
  }
  .typing-indicator span:nth-child(1) { animation-delay: -0.32s; }
  .typing-indicator span:nth-child(2) { animation-delay: -0.16s; }
  @keyframes bounce {
    0%, 80%, 100% { transform: scale(0); }
    40% { transform: scale(1); }
  }
</style>
`);
  document.body.insertAdjacentHTML('beforeend', `
<div id="ss-chatbot-container" class="fixed bottom-24 md:bottom-8 right-4 md:right-8 z-[9999]">
  <!-- Floating Button -->
  <button id="ss-chat-btn" class="w-14 h-14 bg-[#60612b] hover:bg-[#484916] text-[#f2f3ae] rounded-full shadow-2xl flex items-center justify-center transition-transform hover:scale-105 active:scale-95">
    <span class="material-symbols-outlined" style="font-size: 28px;">chat_bubble</span>
  </button>

  <!-- Chat Window -->
  <div id="ss-chat-window" class="hidden absolute bottom-20 right-0 w-[340px] h-[500px] max-h-[80vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-stone-100 transition-all origin-bottom-right chatbot-slide-up">
    <!-- Header -->
    <div class="bg-[#f2f3ae] px-4 py-4 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
          <img src="https://api.dicebear.com/7.x/bottts/svg?seed=ShopSisters&backgroundColor=transparent" alt="Bot" class="w-8 h-8 rounded-full" />
        </div>
        <div>
          <h3 class="font-bold text-[#60612b] text-sm tracking-tight">Trợ lý Shop Sisters</h3>
          <div class="flex items-center gap-1">
            <div class="w-2 h-2 bg-green-500 rounded-full"></div>
            <span class="text-[10px] text-[#60612b] uppercase tracking-widest font-medium">Trực tuyến</span>
          </div>
        </div>
      </div>
      <button id="ss-chat-close" class="text-[#60612b] hover:bg-[#60612b]/10 rounded-full p-1 opacity-70 hover:opacity-100 transition-colors">
        <span class="material-symbols-outlined">close</span>
      </button>
    </div>
    
    <!-- Messages Body -->
    <div id="ss-chat-messages" class="flex-1 p-4 overflow-y-auto bg-slate-50 flex flex-col gap-3 text-sm">
      <div class="flex gap-2">
        <div class="w-8 h-8 rounded-full bg-[#f2f3ae] flex-shrink-0 flex items-center justify-center"><span class="material-symbols-outlined text-[#60612b] text-sm">robot_2</span></div>
        <div class="bg-white px-4 py-2.5 rounded-2xl rounded-tl-sm shadow-sm text-stone-700 max-w-[85%] border border-stone-100 leading-relaxed">
          Chào bạn! 👋 Tôi là trợ lý AI của Shop Sisters. Bạn cần hỗ trợ về sản phẩm xách tay Đức, đơn hàng hay khuyến mãi hôm nay ạ?
        </div>
      </div>
    </div>
    
    <!-- Quick Replies -->
    <div id="ss-quick-replies" class="px-3 pb-2 flex gap-2 overflow-x-auto whitespace-nowrap hide-scrollbar bg-slate-50">
       <button class="text-[11px] border border-[#60612b]/20 bg-white text-[#60612b] px-3 py-1.5 rounded-full hover:bg-[#f2f3ae] transition-colors" onclick="sendQuickReply('Cách mua hàng')">Cách mua hàng?</button>
       <button class="text-[11px] border border-[#60612b]/20 bg-white text-[#60612b] px-3 py-1.5 rounded-full hover:bg-[#f2f3ae] transition-colors" onclick="sendQuickReply('Có khuyến mãi không')">Khuyến mãi</button>
       <button class="text-[11px] border border-[#60612b]/20 bg-white text-[#60612b] px-3 py-1.5 rounded-full hover:bg-[#f2f3ae] transition-colors" onclick="sendQuickReply('Tra cứu đơn hàng')">Đơn hàng</button>
    </div>
    
    <!-- Input Form -->
    <div class="p-3 bg-white border-t border-stone-100 flex items-center gap-2">
      <input type="text" id="ss-chat-input" class="w-full text-sm bg-stone-50 border-none outline-none focus:ring-0 rounded-full px-4 py-2.5 placeholder-stone-400 text-stone-700 font-medium" placeholder="Nhập tin nhắn..." autocomplete="off" />
      <button id="ss-chat-submit" class="w-10 h-10 bg-[#60612b] text-white rounded-full flex items-center justify-center flex-shrink-0 hover:bg-[#484916] transition-colors shadow-md disabled:opacity-50">
        <span class="material-symbols-outlined text-[18px]">send</span>
      </button>
    </div>
  </div>
</div>
`);

  const btn = document.getElementById('ss-chat-btn');
  const win = document.getElementById('ss-chat-window');
  const close = document.getElementById('ss-chat-close');
  const input = document.getElementById('ss-chat-input');
  const submit = document.getElementById('ss-chat-submit');
  const messages = document.getElementById('ss-chat-messages');
  const quickReplies = document.getElementById('ss-quick-replies');

  let isOpen = false;

  const toggleChat = () => {
    isOpen = !isOpen;
    if (isOpen) {
      win.classList.remove('hidden');
      btn.innerHTML = '<span class="material-symbols-outlined" style="font-size: 28px;">close</span>';
      setTimeout(() => input.focus(), 100);
    } else {
      win.classList.add('hidden');
      btn.innerHTML = '<span class="material-symbols-outlined" style="font-size: 28px;">chat_bubble</span>';
    }
  };

  btn.addEventListener('click', toggleChat);
  close.addEventListener('click', toggleChat);

  const getAIResponse = (text) => {
    const lower = text.toLowerCase();
    if (lower.includes('sản phẩm') || lower.includes('hàng')) {
      return "Tất cả sản phẩm của Shop Sisters đều là hàng xách tay 100% nội địa Đức với bill đầy đủ (như Balea, Doppelherz, Weleda). Bạn đang tìm dòng Mỹ phẩm, Sức khỏe hay Mẹ & Bé ạ?";
    }
    if (lower.includes('mua') || lower.includes('đặt')) {
      return "Cách mua hàng rất đơn giản: Chọn sản phẩm -> Bấm 'Thêm vào giỏ' -> Chèn thông tin nhận hàng -> Lựa chọn thanh toán. Nếu đơn hàng trên 1 triệu, shop Freeship toàn quốc nhé!";
    }
    if (lower.includes('đơn') || lower.includes('theo dõi') || lower.includes('tra cứu')) {
      return "Để tra cứu đơn hàng, bạn vui lòng cung cấp mã đơn (Mabill bắt đầu bằng #SS) vào đây, hệ thống sẽ báo ngay tình trạng vận chuyển cho bạn.";
    }
    if (lower.includes('thanh toán') || lower.includes('chuyển khoản')) {
      return "Shop Sisters hỗ trợ 3 hình thức thanh toán: 1. Thanh toán tiền mặt khi nhận hàng (COD). 2. Chuyển khoản ngân hàng. 3. Quẹt thẻ/Ví Momo VNPay qua cổng trực tuyến.";
    }
    if (lower.includes('khuyến mãi') || lower.includes('sale') || lower.includes('giảm giá')) {
      return "Bên mình đang có chương trình 'Gói Combo Tiết Kiệm' mua nhiều giảm sâu và trang 'Khuyến mãi' xả kho giảm tới 30%. Bạn hãy nhấp vào menu Khuyến Mãi để săn deal nha!";
    }
    if (lower.includes('chào') || lower.includes('hi') || lower.includes('hello')) {
       return "Chào bạn, Trợ lý AI của Shop Sisters rất vui được hỗ trợ bạn!";
    }
    if (lower.includes('thật') || lower.includes('giả') || lower.includes('auth')) {
       return "Khẳng định với bạn 100% hàng tiêu dùng, mỹ phẩm, vitamin tại Shop Sisters được xách tay trực tiếp từ chuỗi siêu thị DM, Rossmann tại Đức. Phát hiện giả đền x10 ạ!";
    }
    return "Cảm ơn bạn đã nhắn. Câu hỏi của bạn đã được ghi nhận. Do lượng tin nhắn hơi đông, tư vấn viên sẽ phản hồi chi tiết lại cho bạn sau vài phút nhé. Hoặc bạn có thể gọi Hotline 098.xxx.yyyy!";
  };

  const addMessage = (text, isUser = false) => {
    const msgHTML = isUser ? `
      <div class="flex gap-2 justify-end mb-1">
        <div class="bg-[#60612b] text-white px-4 py-2.5 rounded-2xl rounded-tr-sm shadow-sm text-sm max-w-[85%] leading-relaxed">${text}</div>
      </div>
    ` : `
      <div class="flex gap-2 mb-1">
        <div class="w-8 h-8 rounded-full bg-[#f2f3ae] flex-shrink-0 flex items-center justify-center"><span class="material-symbols-outlined text-[#60612b] text-sm">robot_2</span></div>
        <div class="bg-white px-4 py-2.5 rounded-2xl rounded-tl-sm shadow-sm text-stone-700 max-w-[85%] border border-stone-100 leading-relaxed">${text}</div>
      </div>
    `;
    messages.insertAdjacentHTML('beforeend', msgHTML);
    messages.scrollTop = messages.scrollHeight;
  };

  const showTyping = () => {
    const html = `
      <div id="ss-typing" class="flex gap-2 mb-1">
        <div class="w-8 h-8 rounded-full bg-[#f2f3ae] flex-shrink-0 flex items-center justify-center"><span class="material-symbols-outlined text-[#60612b] text-sm">robot_2</span></div>
        <div class="bg-white px-4 py-3 rounded-2xl rounded-tl-sm shadow-sm border border-stone-100 typing-indicator flex items-center justify-center">
          <span></span><span></span><span></span>
        </div>
      </div>
    `;
    messages.insertAdjacentHTML('beforeend', html);
    messages.scrollTop = messages.scrollHeight;
  };

  const hideTyping = () => {
    const el = document.getElementById('ss-typing');
    if (el) el.remove();
  };

  const handleSend = () => {
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    quickReplies.style.display = 'none';
    
    addMessage(text, true);
    submit.disabled = true;
    
    showTyping();
    
    setTimeout(() => {
      hideTyping();
      const reply = getAIResponse(text);
      addMessage(reply, false);
      submit.disabled = false;
    }, 1200 + Math.random() * 800);
  };

  submit.addEventListener('click', handleSend);
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
  });

  window.sendQuickReply = (text) => {
    input.value = text;
    handleSend();
  };
});
