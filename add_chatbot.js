const fs = require('fs');
const path = require('path');

const dir = __dirname;
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const chatUI = `
<!-- AI Chatbot Interface -->
<div id="ai-chat-popup" class="fixed bottom-24 right-6 w-80 sm:w-96 bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,22,75,0.3)] border border-surface-container-high overflow-hidden z-[60] flex-col hidden transition-all duration-300 origin-bottom-right scale-95 opacity-0">
    <!-- Header -->
    <div class="primary-gradient p-5 flex justify-between items-center text-white">
        <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-primary">
                <span class="material-symbols-outlined !text-[20px]" style="font-variation-settings: 'FILL' 1;">smart_toy</span>
            </div>
            <div>
                <h3 class="font-bold text-sm tracking-wide">SISTERS AI</h3>
                <p class="text-[10px] text-white/80 flex items-center gap-1">
                    <span class="w-1.5 h-1.5 rounded-full bg-green-400"></span> Đang trực tuyến
                </p>
            </div>
        </div>
        <button id="close-chat" class="text-white/80 hover:text-white hover:rotate-90 transition-all p-1">
            <span class="material-symbols-outlined">close</span>
        </button>
    </div>
    
    <!-- Messages Area -->
    <div id="chat-messages" class="flex-1 h-80 overflow-y-auto p-5 bg-surface-container-low/50 flex flex-col gap-4 text-sm font-body">
        <!-- AI Message -->
        <div class="flex items-start gap-2">
            <div class="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <span class="material-symbols-outlined !text-[16px]">smart_toy</span>
            </div>
            <div class="bg-white p-3 rounded-2xl rounded-tl-sm shadow-sm text-on-surface-variant max-w-[85%]">
                Chào bạn! 👋 Mình là trợ lý AI của SHOP SISTERS. Mình có thể tư vấn sản phẩm, hướng dẫn Skincare hoặc kiểm tra ưu đãi cho bạn. Bạn cần hỗ trợ gì ạ?
            </div>
        </div>
    </div>
    
    <!-- Suggestions -->
    <div class="px-3 pb-2 flex gap-2 overflow-x-auto hide-scrollbar" id="chat-suggestions">
        <button class="shrink-0 text-[11px] font-semibold bg-primary/5 text-primary px-3 py-1.5 rounded-full hover:bg-primary/10 transition-colors border border-primary/10">Tư vấn trị mụn</button>
        <button class="shrink-0 text-[11px] font-semibold bg-primary/5 text-primary px-3 py-1.5 rounded-full hover:bg-primary/10 transition-colors border border-primary/10">Có khuyến mãi gì?</button>
    </div>

    <!-- Input Area -->
    <div class="p-3 bg-white border-t border-surface-container-high flex items-center gap-2">
        <input type="text" id="chat-input" class="flex-1 bg-surface-container-low border-none rounded-full px-4 py-2.5 text-sm focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-outline" placeholder="Nhập câu hỏi...">
        <button id="send-chat" class="w-10 h-10 rounded-full bg-[#00164b] text-[#fdd403] flex items-center justify-center hover:bg-[#002878] transition-colors shadow-md active:scale-95 disabled:opacity-50">
            <span class="material-symbols-outlined !text-lg text-white">send</span>
        </button>
    </div>
</div>

<style>
    .hide-scrollbar::-webkit-scrollbar { display: none; }
    .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
</style>

<script>
    document.addEventListener("DOMContentLoaded", () => {
        const triggers = document.querySelectorAll("button[title='Hỗ trợ AI'], button[title='Hỗ Trợ AI']");
        const chatPopup = document.getElementById("ai-chat-popup");
        const closeChatBtn = document.getElementById("close-chat");
        const chatInput = document.getElementById("chat-input");
        const sendBtn = document.getElementById("send-chat");
        const messagesDiv = document.getElementById("chat-messages");
        const suggestions = document.querySelectorAll("#chat-suggestions button");
        
        let isOpen = false;

        function toggleChat() {
            isOpen = !isOpen;
            if(isOpen) {
                chatPopup.style.display = "flex";
                setTimeout(() => {
                    chatPopup.classList.remove("scale-95", "opacity-0");
                    chatPopup.classList.add("scale-100", "opacity-100");
                }, 10);
                chatInput.focus();
            } else {
                chatPopup.classList.remove("scale-100", "opacity-100");
                chatPopup.classList.add("scale-95", "opacity-0");
                setTimeout(() => {
                    chatPopup.style.display = "none";
                }, 300);
            }
        }

        triggers.forEach(btn => btn.addEventListener("click", toggleChat));
        closeChatBtn.addEventListener("click", toggleChat);

        function addMessage(text, isUser) {
            const msgDiv = document.createElement('div');
            msgDiv.className = isUser ? 'flex items-end justify-end gap-2' : 'flex items-start gap-2';
            
            const content = isUser 
                ? \`<div class="bg-primary text-white p-3 rounded-2xl rounded-tr-sm shadow-sm max-w-[85%]">\${text}</div>\`
                : \`
                <div class="w-8 h-8 rounded-full bg-primary/10 flex flex-shrink-0 items-center justify-center text-primary">
                    <span class="material-symbols-outlined !text-[16px]">smart_toy</span>
                </div>
                <div class="bg-white p-3 rounded-2xl rounded-tl-sm shadow-sm text-on-surface-variant max-w-[85%]">
                    \${text}
                </div>\`;
            
            msgDiv.innerHTML = content;
            messagesDiv.appendChild(msgDiv);
            messagesDiv.scrollTop = messagesDiv.scrollHeight;
        }

        function handleSend() {
            const text = chatInput.value.trim();
            if(!text) return;
            
            addMessage(text, true);
            chatInput.value = "";
            
            // Mock AI behavior
            setTimeout(() => {
                const aiResponses = [
                    "Hiện tại tôi là AI thử nghiệm (Mockup) nên chưa phân tích dữ liệu phức tạp được. Tuy nhiên, ở phiên bản chính thức, tôi sẽ tích hợp GPT-4 để đọc bảng thành phần mỹ phẩm giúp bạn!",
                    "Shop Sisters luôn ưu tiên sức khỏe và nhan sắc của bạn. Bạn muốn xem các ưu đãi đang giảm 15% không?",
                    "Để tích hợp AI thật sự mượt mà như người, team lập trình sẽ nối tôi với API của OpenAI hoặc Gemini sau khi ứng dụng Frontend hoàn tất nha."
                ];
                const res = text.toLowerCase().includes("mụn") ? "Với làn da mụn, bạn nên tham khảo dòng Eucerin hoặc La Roche-Posay nhé. Bạn có muốn xem thêm chi tiết không?" : aiResponses[Math.floor(Math.random() * aiResponses.length)];
                addMessage(res, false);
            }, 1000);
        }

        sendBtn.addEventListener("click", handleSend);
        chatInput.addEventListener("keypress", (e) => {
            if(e.key === 'Enter') handleSend();
        });

        suggestions.forEach(btn => {
            btn.addEventListener("click", () => {
                chatInput.value = btn.innerText;
                handleSend();
            });
        });
    });
</script>
`;

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Remove existing static chat button if it exists, to clean up duplicates
  // Not strictly necessary since we attach events to it, but let's just append the script before tracking </body>
  
  if (!content.includes('id="ai-chat-popup"')) {
    content = content.replace('</body>', `\n${chatUI}\n</body>`);
    fs.writeFileSync(filePath, content, 'utf8');
  }
});

console.log('Successfully added Chatbot UI to all pages.');
