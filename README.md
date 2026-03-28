<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Hóa 10 - Tạo đề theo ma trận</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <div class="background-glow glow-1"></div>
  <div class="background-glow glow-2"></div>

  <main class="app-shell">
    <header class="hero card">
      <div>
        <span class="badge badge-primary">Frontend tĩnh - up GitHub Pages được</span>
        <h1>Đề khảo sát Hóa học 10 theo ma trận</h1>
        <p>
          Sinh đề mới từ ngân hàng câu hỏi, giới hạn thời gian làm bài, lưu tiến trình,
          ghi nhận số lần rời khỏi bài làm và hiển thị lời giải chi tiết sau khi nộp.
        </p>
      </div>
      <div class="hero-stats">
        <div class="stat-card">
          <strong>18</strong>
          <span>Câu nhiều lựa chọn</span>
        </div>
        <div class="stat-card">
          <strong>4</strong>
          <span>Câu đúng / sai</span>
        </div>
        <div class="stat-card">
          <strong>6</strong>
          <span>Câu trả lời ngắn</span>
        </div>
        <div class="stat-card highlight">
          <strong>10</strong>
          <span>Thang điểm</span>
        </div>
      </div>
    </header>

    <section id="start-section" class="grid-layout">
      <div class="card">
        <div class="section-heading">
          <h2>Thông tin học sinh</h2>
          <p>Nhập trước khi bắt đầu làm bài.</p>
        </div>

        <form id="student-form" class="student-form">
          <div class="field-grid">
            <label class="field">
              <span>Họ và tên</span>
              <input id="student-name" name="studentName" type="text" placeholder="Ví dụ: Nguyễn Văn A" autocomplete="name" required />
            </label>
            <label class="field">
              <span>Lớp</span>
              <input id="student-class" name="studentClass" type="text" placeholder="Ví dụ: 10A1" required />
            </label>
          </div>

          <div class="quick-info">
            <div><strong>Thời gian:</strong> <span id="duration-label">45 phút</span></div>
            <div><strong>Tự động lưu:</strong> Có</div>
            <div><strong>Đề mới:</strong> Không trùng đề vừa làm xong</div>
          </div>

          <div class="button-row">
            <button type="submit" class="btn btn-primary">Bắt đầu làm bài</button>
            <button type="button" id="start-new-btn" class="btn btn-secondary">Tạo đề mới hoàn toàn</button>
          </div>
        </form>

        <div id="resume-card" class="resume-card hidden">
          <div>
            <h3>Phát hiện bài đang làm dở</h3>
            <p id="resume-text"></p>
          </div>
          <div class="button-row compact">
            <button id="resume-btn" class="btn btn-primary" type="button">Tiếp tục làm bài</button>
            <button id="discard-btn" class="btn btn-ghost" type="button">Bỏ bài cũ, tạo đề mới</button>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="section-heading">
          <h2>Ma trận đề</h2>
          <p>Bám theo cấu trúc trong ảnh bạn gửi.</p>
        </div>
        <div id="matrix-summary" class="matrix-summary"></div>

        <div class="feature-list">
          <div class="feature-item">
            <strong>Chủ đề phủ đủ:</strong>
            <span>Cấu tạo nguyên tử, Bảng tuần hoàn, Liên kết hóa học, Oxi hóa - khử, Năng lượng hóa học, Tốc độ phản ứng.</span>
          </div>
          <div class="feature-item">
            <strong>Chấm điểm:</strong>
            <span>Tổng 40 ý chấm × 0,25 = 10 điểm.</span>
          </div>
          <div class="feature-item">
            <strong>Chống lặp:</strong>
            <span>Ưu tiên sinh đề mới hoàn toàn so với đề liền trước, đồng thời tránh lặp nguyên xi đề cũ trong lịch sử local.</span>
          </div>
        </div>
      </div>
    </section>

    <section id="exam-section" class="hidden">
      <div class="exam-toolbar card sticky-toolbar">
        <div class="toolbar-top">
          <div>
            <div class="muted">Thí sinh</div>
            <div id="student-info" class="student-info"></div>
          </div>
          <div class="toolbar-pills">
            <div class="pill pill-time">⏳ <span id="timer">45:00</span></div>
            <div class="pill">🚪 Thoát: <span id="exit-counter">0</span></div>
            <div class="pill">🎯 Tiến độ: <span id="progress-label">0 / 40</span></div>
          </div>
        </div>
        <div class="progress-wrap">
          <div id="progress-bar" class="progress-bar"></div>
        </div>
        <div class="button-row compact top-gap">
          <button id="submit-btn" class="btn btn-primary" type="button">Nộp bài</button>
          <button id="save-note-btn" class="btn btn-ghost" type="button">Đã tự động lưu</button>
        </div>
      </div>

      <div id="question-container" class="question-container"></div>
    </section>

    <section id="result-section" class="hidden">
      <div id="result-summary" class="card"></div>
      <div class="button-row result-actions">
        <button id="new-exam-after-result" class="btn btn-primary" type="button">Làm đề mới</button>
        <button id="back-home-btn" class="btn btn-secondary" type="button">Về màn hình đầu</button>
      </div>
      <div id="result-details" class="result-details"></div>
    </section>
  </main>

  <div id="toast" class="toast hidden"></div>

  <script type="module" src="./js/app.js"></script>
</body>
</html>
