/**
 * BAD APPLE ON YOUTUBE HOMEPAGE
 * Author: Vu Tri Dung (Example)
 * Usage:
 * 1. Open YouTube Homepage (Desktop view)
 * 2. Press F12 -> Console
 * 3. Paste this entire script and hit Enter
 * 4. Click the red button "CHẠY BAD APPLE!!" and select your bad_apple.mp4 file.
 */

(function() {
    // --- CẤU HÌNH ---
    const COLS = 4; // Số cột video (YouTube mặc định thường là 4)
    const ROWS = 3; // Số dòng video muốn hiển thị
    const TOTAL_SCREENS = COLS * ROWS;

    // --- TẠO GIAO DIỆN CHỌN FILE ---
    const btn = document.createElement('input');
    btn.type = 'file';
    btn.accept = 'video/*';
    btn.style.display = 'none'; // Ẩn nút gốc
    
    // Tạo nút bấm đẹp
    const label = document.createElement('label');
    label.innerText = "📁 CHẠY BAD APPLE!!";
    label.style.position = 'fixed';
    label.style.top = '80px'; // Né thanh search bar của YouTube ra xíu
    label.style.left = '20px';
    label.style.zIndex = '10000';
    label.style.background = '#ff0033'; // Màu đỏ YouTube
    label.style.color = '#fff';
    label.style.padding = '12px 24px';
    label.style.borderRadius = '4px';
    label.style.cursor = 'pointer';
    label.style.fontFamily = 'Roboto, Arial, sans-serif';
    label.style.fontSize = '14px';
    label.style.fontWeight = 'bold';
    label.style.boxShadow = '0 4px 10px rgba(0,0,0,0.5)';
    
    label.appendChild(btn);
    document.body.appendChild(label);

    console.log("%c[Bad Apple Script Loaded] %cHãy bấm nút màu đỏ để chọn video!", "color: red; font-weight: bold; font-size: 16px;", "color: yellow;");

    // --- XỬ LÝ KHI CHỌN FILE ---
    btn.onchange = function(e) {
        const file = e.target.files[0];
        if (!file) return;

        label.innerText = "⏳ Đang tải...";
        
        const videoUrl = URL.createObjectURL(file);
        startBadApple(videoUrl);
        
        // Ẩn nút sau 2 giây
        setTimeout(() => { label.style.display = 'none'; }, 2000);
    };

    function startBadApple(url) {
        // 1. Tạo thẻ Video ẩn (Source)
        const video = document.createElement('video');
        video.src = url;
        video.loop = true;
        video.muted = true; // Bắt buộc mute để trình duyệt cho phép autoplay
        video.style.display = 'none';
        document.body.appendChild(video);

        // 2. Tìm các ô thumbnail trên YouTube
        // Selector này target vào các container chứa thumbnail
        const containers = document.querySelectorAll('ytd-rich-grid-media, ytd-video-renderer');
        
        let screens = [];
        let count = 0;

        // Lặp qua các container để chèn Canvas
        for (let i = 0; i < containers.length; i++) {
            if (count >= TOTAL_SCREENS) break;

            // Tìm vị trí của ảnh thumbnail gốc
            const thumbContainer = containers[i].querySelector('ytd-thumbnail');
            
            if (thumbContainer) {
                // Chỉnh CSS để Canvas đè lên chuẩn
                thumbContainer.style.position = 'relative';
                
                const canvas = document.createElement('canvas');
                canvas.style.position = 'absolute';
                canvas.style.top = '0';
                canvas.style.left = '0';
                canvas.style.width = '100%';
                canvas.style.height = '100%';
                canvas.style.zIndex = '999'; // Layer cao nhất
                canvas.style.pointerEvents = 'none'; // Để vẫn click được vào video nếu muốn
                
                thumbContainer.appendChild(canvas);
                
                screens.push({
                    canvas: canvas,
                    ctx: canvas.getContext('2d', { alpha: false }) // alpha: false giúp tăng hiệu năng render
                });
                count++;
            }
        }

        console.log(`Setup hoàn tất: Đã tìm thấy ${screens.length} màn hình.`);

        // 3. Play video và bắt đầu vòng lặp render
        video.play().then(() => {
            renderLoop();
        }).catch(err => {
            console.error("Lỗi phát video:", err);
            alert("Trình duyệt chặn autoplay. Hãy click chuột bất kỳ đâu trên trang rồi thử lại!");
        });

        // 4. Vòng lặp Render (60fps)
        function renderLoop() {
            if (video.paused || video.ended) return;

            const vW = video.videoWidth;
            const vH = video.videoHeight;
            
            // Chia video gốc thành lưới
            const chunkW = vW / COLS;
            const chunkH = vH / ROWS;

            screens.forEach((screen, index) => {
                // Tính toán vị trí miếng cắt
                const col = index % COLS;
                const row = Math.floor(index / COLS);

                // Đồng bộ kích thước canvas với kích thước hiển thị (Responsive)
                if (screen.canvas.width !== screen.canvas.clientWidth) {
                    screen.canvas.width = screen.canvas.clientWidth;
                    screen.canvas.height = screen.canvas.clientHeight;
                }

                // CẮT & VẼ
                screen.ctx.drawImage(
                    video, 
                    col * chunkW, row * chunkH, chunkW, chunkH, // Source rect (cắt từ video)
                    0, 0, screen.canvas.width, screen.canvas.height // Dest rect (vẽ lên canvas)
                );
            });

            requestAnimationFrame(renderLoop);
        }
    }
})();