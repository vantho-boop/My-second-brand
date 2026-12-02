(() => {
  'use strict';

  const STORAGE_KEY = 'second_brain_vault_v1';

  const DEFAULT_VAULT = {
    name: 'My Second Brain',
    theme: 'dark',
    mode: 'split',
    folders: [
      { id: 'f-inbox', name: '00 - Inbox', open: true },
      { id: 'f-notes', name: '01 - Kiến thức cốt lõi', open: true },
      { id: 'f-daily', name: '02 - Daily Notes', open: false },
      { id: 'f-projects', name: '03 - Dự án', open: false }
    ],
    notes: [
      {
        id: 'n-welcome',
        title: 'Chào mừng đến với Second Brain',
        folderId: 'f-inbox',
        starred: true,
        updatedAt: Date.now(),
        content: `Đây là không gian lưu trữ và kết nối tri thức cá nhân của bạn — hoạt động **100% riêng tư** ngay trên trình duyệt.

> [!TIP] Mẹo bắt đầu nhanh
> - Gõ \`[[\` trong trình soạn thảo để liên kết tới ghi chú khác, ví dụ: [[Phương pháp Zettelkasten]] hoặc [[Xây dựng thói quen đọc sách]].
> - Dùng \`#tag\` như #kienthuc #secondbrain để phân loại ý tưởng.
> - Nhấn **Ctrl + K** (hoặc **Cmd + K**) để mở Command Palette tìm nhanh mọi thứ.
> - Nhấn biểu tượng **Graph** ở thanh bên trái (hoặc **Ctrl + G**) để xem bản đồ mạng lưới tri thức.

## Tính năng nổi bật

- [x] Lưu trữ cục bộ an toàn bằng LocalStorage (không gửi dữ liệu lên server)
- [x] Hỗ trợ đầy đủ Markdown, bảng biểu, code block và Callout
- [x] Liên kết hai chiều \`[[Wikilinks]]\` & tự động phát hiện **Backlinks**
- [x] Bản đồ tri thức tương tác (**Knowledge Graph**)
- [ ] Nhập ghi chú \`.md\` từ máy tính hoặc sao lưu Vault (.json)

## Khám phá tiếp

1. Đọc thêm về [[Phương pháp Zettelkasten]]
2. Xem cách tổ chức [[Hệ thống PARA]]
3. Ghi chép hằng ngày với nút **Daily Note** ở thanh công cụ bên trái.`
      },
      {
        id: 'n-zettelkasten',
        title: 'Phương pháp Zettelkasten',
        folderId: 'f-notes',
        starred: true,
        updatedAt: Date.now() - 3600000,
        content: `# Phương pháp Zettelkasten

**Zettelkasten** (Hộp ghi chú) là phương pháp quản lý tri thức do nhà xã hội học Niklas Luhmann phát triển. Thay vì lưu ghi chú theo thư mục cứng nhắc, bạn kết nối các ý tưởng nguyên tử với nhau.

## 3 nguyên tắc cốt lõi

1. **Nguyên tử hóa (Atomicity)**: Mỗi ghi chú chỉ nên chứa **một ý tưởng trọn vẹn**.
2. **Viết bằng ngôn ngữ của chính bạn**: Không copy-paste nguyên văn; hãy diễn giải lại để thực sự hiểu.
3. **Liên kết dày đặc**: Mọi ghi chú mới nên nối với ít nhất 1-2 ghi chú cũ thông qua \`[[Wikilinks]]\`.

> [!NOTE] Liên kết gợi ý
> Kết hợp Zettelkasten với [[Hệ thống PARA]] giúp tách biệt giữa *tri thức dài hạn* và *dự án ngắn hạn*.

Xem thêm: [[Xây dựng thói quen đọc sách]] · [[Chào mừng đến với Second Brain]]

#phuongphap #zettelkasten #kienthuc`
      },
      {
        id: 'n-para',
        title: 'Hệ thống PARA',
        folderId: 'f-notes',
        starred: false,
        updatedAt: Date.now() - 7200000,
        content: `# Hệ thống PARA

PARA là khung tổ chức thông tin theo **khả năng hành động (actionability)** gồm 4 nhóm:

| Nhóm | Ý nghĩa | Ví dụ |
| :--- | :--- | :--- |
| **Projects** | Mục tiêu ngắn hạn có deadline | [[Kế hoạch học tập Q1]] |
| **Areas** | Trách nhiệm duy trì dài hạn | Sức khỏe, Tài chính |
| **Resources** | Chủ đề quan tâm tham khảo | [[Phương pháp Zettelkasten]] |
| **Archives** | Những thứ đã hoàn thành / tạm dừng | Dự án cũ |

#productivity #para #secondbrain`
      },
      {
        id: 'n-reading',
        title: 'Xây dựng thói quen đọc sách',
        folderId: 'f-notes',
        starred: false,
        updatedAt: Date.now() - 10800000,
        content: `# Xây dựng thói quen đọc sách

Đọc nhiều không quan trọng bằng **giữ lại và áp dụng** được bao nhiêu.

## Quy trình 3 bước
- [x] Đọc và đánh dấu những đoạn tâm đắc
- [ ] Tóm tắt thành các ghi chú nguyên tử theo [[Phương pháp Zettelkasten]]
- [ ] Liên kết vào các dự án thực tế trong [[Hệ thống PARA]]

#docsach #thoiquen`
      },
      {
        id: 'n-project-q1',
        title: 'Kế hoạch học tập Q1',
        folderId: 'f-projects',
        starred: false,
        updatedAt: Date.now() - 14400000,
        content: `# Kế hoạch học tập Q1

Mục tiêu quý này là hoàn thiện không gian [[Chào mừng đến với Second Brain]] và duy trì ghi chép hằng ngày.

## Danh sách công việc
- [x] Thiết lập môi trường lưu trữ riêng tư trên GitHub
- [ ] Viết ít nhất 3 ghi chú kiến thức mỗi tuần
- [ ] Kết nối các ghi chú cũ bằng \`[[Wikilinks]]\`

> [!WARNING] Lưu ý bảo mật
> Nếu bạn muốn giữ ghi chú hoàn toàn riêng tư, hãy để kho dữ liệu ở trình duyệt hoặc dùng GitHub Private Repo.

#duan #kehoach`
      }
    ],
    openTabIds: ['n-welcome', 'n-zettelkasten'],
    activeNoteId: 'n-welcome',
    installedPacks: []
  };

  const ANTIGRAVITY_PACK = {
    packId: 'antigravity-v1',
    folder: { id: 'f-antigravity', name: '04 - Antigravity Knowledge', open: true },
    notes: [
      {
        id: 'n-agy-overview',
        title: 'Tổng quan hệ sinh thái Antigravity',
        folderId: 'f-antigravity',
        starred: true,
        updatedAt: Date.now(),
        content: `# Tổng quan hệ sinh thái Antigravity

Đây là bản đồ tri thức tổng hợp toàn bộ **kỹ năng (Skills)**, **lệnh tắt (Slash Commands)** và **quy trình làm việc (Workflows)** trong Antigravity.

> [!TIP] Cách sử dụng bộ tri thức này
> Mở **Knowledge Graph** (\`Ctrl + G\`) để xem cách các kỹ năng liên kết với nhau, hoặc dùng **Command Palette** (\`Ctrl + K\`) để tra cứu nhanh từng quy trình.

## Bản đồ các chủ đề chính

- [[Antigravity Slash Commands]] — Các lệnh điều phối nhanh như \`/goal\`, \`/plan\`, \`/grill-me\`, \`/teamwork\`
- [[Kỹ năng Web App Development]] — Thiết kế UI/UX, Vanilla CSS, tránh các lỗi thẩm mỹ phổ biến và tối ưu SEO
- [[Kỹ năng GitHub & Git CLI]] — Quy trình làm việc với \`gh\`, Pull Request, Issues và debug GitHub Actions
- [[Hệ sinh thái Google Workspace CLIs]] — Kết nối và tự động hóa \`gdrive\`, \`gdocs\`, \`gsheets\`, \`gslides\`
- [[Generative UI & Artifacts]] — Tạo widget tương tác, báo cáo Markdown, biểu đồ Mermaid và URL Bookmarks
- [[Subagents & Tự động hóa môi trường]] — Điều phối tác vụ song song bằng Subagents, \`env-setup\` và \`migrate-workflows\`

#antigravity #moc #kienthuc`
      },
      {
        id: 'n-agy-commands',
        title: 'Antigravity Slash Commands',
        folderId: 'f-antigravity',
        starred: false,
        updatedAt: Date.now() - 60000,
        content: `# Antigravity Slash Commands

Slash Commands là các phím tắt giúp kích hoạt nhanh chế độ làm việc chuyên biệt trong Antigravity.

| Lệnh | Mục đích | Khi nào nên dùng |
| :--- | :--- | :--- |
| \`/goal\` | Chạy tác vụ dài hạn, tự kiểm tra kỹ cho tới khi đạt mục tiêu | Tác vụ lớn cần độ chính xác cao, chạy xuyên suốt |
| \`/plan\` | Lập kế hoạch từng bước chi tiết trước khi viết code | Tính năng phức tạp, nhiều file hoặc kiến trúc mới |
| \`/grill-me\` | Phỏng vấn tương tác để làm rõ thiết kế & yêu cầu | Khi ý tưởng còn mơ hồ, cần chốt quyết định kỹ thuật |
| \`/teamwork\` | Điều phối đội ngũ nhiều agent tự động phối hợp | Dự án lớn có thể chia nhiều luồng song song |

> [!NOTE] Mẹo kết hợp
> Với dự án mới, hãy bắt đầu bằng \`/grill-me\` hoặc \`/plan\`, sau đó triển khai theo [[Kỹ năng Web App Development]] và quản lý mã nguồn qua [[Kỹ năng GitHub & Git CLI]].

Quay lại: [[Tổng quan hệ sinh thái Antigravity]]

#antigravity #commands #workflow`
      },
      {
        id: 'n-agy-webapp',
        title: 'Kỹ năng Web App Development',
        folderId: 'f-antigravity',
        starred: false,
        updatedAt: Date.now() - 120000,
        content: `# Kỹ năng Web App Development

Hướng dẫn xây dựng ứng dụng web thẩm mỹ cao, nhanh và chuẩn UX trong Antigravity.

## Công nghệ & Quy chuẩn cốt lõi

- **Core**: HTML5 ngữ nghĩa (semantic), Vanilla CSS (chỉ dùng TailwindCSS khi được yêu cầu rõ), JavaScript sạch.
- **Framework**: Chỉ dùng Next.js / Vite / React khi bài toán thực sự cần web app phức tạp.
- **Thẩm mỹ (Aesthetics)**:
  - Thiết kế hướng công năng (**Function-Driven Design**), loại bỏ chi tiết thừa.
  - Bảng màu hài hòa (HSL), typography rõ ràng từ Google Fonts, hiệu ứng hover/micro-animation tinh tế.
  - Đầy đủ responsive trên desktop và mobile.

## Các lỗi thiết kế cần tránh (Forbidden Clichés)

- [x] Không lạm dụng giao diện Dashboard cho tác vụ không cần Dashboard
- [x] Không dùng chữ tím / viền neon tím trên nền tối
- [x] Không dùng nền lưới (grid background) hay hạt mesh gây rối mắt
- [x] Không nhồi nhét quá nhiều card lồng nhau hoặc icon trang trí vô nghĩa

## Quy trình triển khai 5 bước

1. **Plan & Understand**: Phân tích mục tiêu người dùng và phác thảo tính năng cốt lõi.
2. **Build Foundation**: Xây dựng hệ thống Design Tokens trong \`styles.css\`.
3. **Create Components**: Tạo các thành phần tái sử dụng, đồng nhất.
4. **Assemble Pages**: Lắp ráp luồng điều hướng và kiểm tra responsive.
5. **Polish & SEO**: Tối ưu \`<title>\`, \`<meta description>\`, một \`<h1>\` duy nhất và hiệu năng tải trang.

Liên kết: [[Tổng quan hệ sinh thái Antigravity]] · [[Generative UI & Artifacts]]

#antigravity #frontend #webdev #design`
      },
      {
        id: 'n-agy-github',
        title: 'Kỹ năng GitHub & Git CLI',
        folderId: 'f-antigravity',
        starred: false,
        updatedAt: Date.now() - 180000,
        content: `# Kỹ năng GitHub & Git CLI

Mọi thao tác với GitHub trong Antigravity đều đi qua CLI chính thức \`gh\` (đã cấu hình sẵn xác thực).

## Các lệnh thường dùng

\`\`\`bash
# Kiểm tra đăng nhập & thông tin repo
gh auth status
gh repo view owner/repo --json name,isPrivate,url

# Làm việc với Pull Request
gh pr list -R owner/repo --state open --limit 20
gh pr view 123 -R owner/repo
gh pr checks 123 -R owner/repo
gh pr create --base main --head my-branch --title "..." --body "..."
\`\`\`

## Debug GitHub Actions bị lỗi

\`\`\`bash
gh run list -R owner/repo --limit 10
gh run view <run-id> -R owner/repo --log-failed | tail -200
\`\`\`

> [!WARNING] Nguyên tắc an toàn
> Các thao tác ghi trên GitHub (tạo PR, comment, merge, issue, release) hiển thị công khai với người khác — chỉ thực hiện khi có yêu cầu rõ ràng.

Xem thêm: [[Tổng quan hệ sinh thái Antigravity]] · [[Subagents & Tự động hóa môi trường]]

#antigravity #github #git #devops`
      },
      {
        id: 'n-agy-gworkspace',
        title: 'Hệ sinh thái Google Workspace CLIs',
        folderId: 'f-antigravity',
        starred: false,
        updatedAt: Date.now() - 240000,
        content: `# Hệ sinh thái Google Workspace CLIs

Antigravity tích hợp sẵn bộ công cụ dòng lệnh cho Google Workspace tại \`/opt/antigravity/bin\`:

| Skill / CLI | Phạm vi sử dụng |
| :--- | :--- |
| **gdrive** | Tìm kiếm, duyệt thư mục, tải lên/xuống, chia sẻ quyền và xuất file Drive |
| **gdocs** | Đọc, tạo, chỉnh sửa, định dạng bảng/ảnh, đồng bộ Markdown với Google Docs |
| **gsheets** | Đọc/ghi ô tính, định dạng, sắp xếp, tạo biểu đồ, import CSV vào Google Sheets |
| **gslides** | Tạo, tóm tắt, chỉnh sửa và xuất bài thuyết trình Google Slides |
| **gcalendar** | Tra cứu và quản lý lịch hẹn trên Google Calendar |

> [!TIP] Quy trình tìm & sửa tài liệu
> Nếu chỉ có tên tài liệu mà chưa có ID, luôn dùng **gdrive** để tìm Document ID trước, sau đó mới dùng **gdocs** hoặc **gsheets** để thao tác nội dung.

Liên kết: [[Tổng quan hệ sinh thái Antigravity]]

#antigravity #googleworkspace #productivity`
      },
      {
        id: 'n-agy-artifacts',
        title: 'Generative UI & Artifacts',
        folderId: 'f-antigravity',
        starred: false,
        updatedAt: Date.now() - 300000,
        content: `# Generative UI & Artifacts

Antigravity sử dụng **Artifacts** và **Generative UI** để trình bày thông tin trực quan thay vì chỉ xuất văn bản thuần.

## Khi nào dùng Artifacts?

- Báo cáo phân tích dài, kế hoạch triển khai, nhật ký thử nghiệm.
- Tệp HTML tự chạy (\`.html\`) để xem trước giao diện hoặc widget tương tác.
- **URL Artifacts (\`.url.json\`)**: Ghim liên kết PR, tài liệu Google Docs đã chỉnh sửa hoặc trang web vừa deploy (như trang GitHub Pages của [[Tổng quan hệ sinh thái Antigravity]]).

## Định dạng hỗ trợ trong Markdown Artifact

- **GitHub Alerts**: \`> [!NOTE]\`, \`> [!TIP]\`, \`> [!IMPORTANT]\`, \`> [!WARNING]\`, \`> [!CAUTION]\`
- **Mermaid Diagrams**: \`flowchart TD/LR\`, \`sequenceDiagram\`, \`stateDiagram-v2\`, \`classDiagram\`, \`erDiagram\`, \`xychart-beta\`
- **LaTeX / KaTeX**: Công thức toán học inline \`$...$\` hoặc block \`$$...$$\`

Liên kết: [[Kỹ năng Web App Development]] · [[Tổng quan hệ sinh thái Antigravity]]

#antigravity #ui #artifacts #visualization`
      },
      {
        id: 'n-agy-subagents',
        title: 'Subagents & Tự động hóa môi trường',
        folderId: 'f-antigravity',
        starred: false,
        updatedAt: Date.now() - 360000,
        content: `# Subagents & Tự động hóa môi trường

## Làm việc với Subagents

- **\`research\`**: Subagent chỉ đọc, tối ưu cho việc khảo sát codebase lớn hoặc tìm kiếm tài liệu nhiều bước mà không làm đầy ngữ cảnh chính.
- **\`self\`**: Kế thừa toàn bộ công cụ và cấu hình của agent chính để xử lý tác vụ song song.
- **\`define_subagent\`**: Tự định nghĩa subagent chuyên biệt cho một nhiệm vụ lặp lại.

## Tự động hóa môi trường & Skill

- **\`env-setup\`**: Tự động kiểm tra repository, cài đặt dependencies, chạy thử build/test và lưu lại script cài đặt.
- **\`migrate-workflows\`**: Chuyển đổi các workflow cũ sang chuẩn \`SKILL.md\` hiện đại.

> [!NOTE] Phối hợp nhóm
> Khi dự án có nhiều hạng mục độc lập, bạn có thể dùng lệnh \`/teamwork\` trong [[Antigravity Slash Commands]] hoặc kết hợp với [[Kỹ năng GitHub & Git CLI]].

Quay lại: [[Tổng quan hệ sinh thái Antigravity]]

#antigravity #subagents #automation`
      }
    ]
  };

  function mergeAntigravityPack(vault) {
    if (!Array.isArray(vault.installedPacks)) vault.installedPacks = [];
    if (vault.installedPacks.includes(ANTIGRAVITY_PACK.packId)) return false;

    if (!vault.folders.some(f => f.id === ANTIGRAVITY_PACK.folder.id)) {
      vault.folders.push(structuredClone(ANTIGRAVITY_PACK.folder));
    }
    const existingIds = new Set(vault.notes.map(n => n.id));
    for (const note of ANTIGRAVITY_PACK.notes) {
      if (!existingIds.has(note.id)) {
        vault.notes.push(structuredClone(note));
      }
    }
    vault.installedPacks.push(ANTIGRAVITY_PACK.packId);
    return true;
  }

  let state = loadState();
  let leftCollapsed = false;
  let rightCollapsed = false;
  let graphOpen = false;
  let wikilinkQuery = null;
  let wikilinkSelectedIdx = 0;
  let commandSelectedIdx = 0;
  let saveTimer = null;

  // DOM Elements
  const el = {
    app: document.getElementById('app'),
    leftSidebar: document.getElementById('left-sidebar'),
    rightSidebar: document.getElementById('right-sidebar'),
    fileTree: document.getElementById('file-tree'),
    starredSection: document.getElementById('starred-section'),
    starredList: document.getElementById('starred-list'),
    vaultStats: document.getElementById('vault-stats'),
    vaultNameLabel: document.getElementById('vault-name-label'),
    tabsContainer: document.getElementById('tabs-container'),
    noteBreadcrumbs: document.getElementById('note-breadcrumbs'),
    noteTitleInput: document.getElementById('note-title-input'),
    editorContainer: document.getElementById('editor-container'),
    markdownEditor: document.getElementById('markdown-editor'),
    markdownPreview: document.getElementById('markdown-preview'),
    wikilinkPopup: document.getElementById('wikilink-popup'),
    btnStarNote: document.getElementById('btn-star-note'),
    statusWords: document.getElementById('status-words'),
    statusChars: document.getElementById('status-chars'),
    statusLinks: document.getElementById('status-links'),
    statusSaved: document.getElementById('status-saved'),
    sidebarSearchInput: document.getElementById('sidebar-search-input'),
    searchResults: document.getElementById('search-results'),
    tagsList: document.getElementById('tags-list'),
    backlinksList: document.getElementById('backlinks-list'),
    backlinksCount: document.getElementById('backlinks-count'),
    unlinkedList: document.getElementById('unlinked-list'),
    unlinkedCount: document.getElementById('unlinked-count'),
    outgoingList: document.getElementById('outgoing-list'),
    outgoingCount: document.getElementById('outgoing-count'),
    outlineList: document.getElementById('outline-list'),
    localGraphCanvas: document.getElementById('local-graph-canvas'),
    graphWorkspace: document.getElementById('graph-workspace'),
    graphCanvas: document.getElementById('graph-canvas'),
    graphTooltip: document.getElementById('graph-tooltip'),
    graphStats: document.getElementById('graph-stats'),
    graphFilterInput: document.getElementById('graph-filter-input'),
    graphShowOrphans: document.getElementById('graph-show-orphans'),
    commandModal: document.getElementById('command-modal'),
    commandInput: document.getElementById('command-input'),
    commandResults: document.getElementById('command-results'),
    vaultModal: document.getElementById('vault-modal'),
    toast: document.getElementById('toast'),
    iconSun: document.getElementById('icon-sun'),
    iconMoon: document.getElementById('icon-moon')
  };

  // --- Persistence ---
  function loadState() {
    let vault = null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.notes) && parsed.notes.length > 0) {
          vault = parsed;
        }
      }
    } catch (e) {
      console.warn('Could not load vault from localStorage:', e);
    }
    if (!vault) {
      vault = structuredClone(DEFAULT_VAULT);
    }
    if (mergeAntigravityPack(vault)) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(vault));
      } catch (e) {
        console.warn('Could not persist merged pack:', e);
      }
    }
    return vault;
  }

  function saveState(immediate = false) {
    el.statusSaved.textContent = 'Đang lưu...';
    clearTimeout(saveTimer);
    const persist = () => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        el.statusSaved.textContent = 'Đã lưu cục bộ';
      } catch (e) {
        el.statusSaved.textContent = 'Lỗi lưu trình duyệt';
      }
    };
    if (immediate) persist();
    else saveTimer = setTimeout(persist, 250);
  }

  function uid(prefix = 'id') {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.remove('hidden');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.toast.classList.add('hidden'), 2600);
  }

  // --- Helpers ---
  function getActiveNote() {
    return state.notes.find(n => n.id === state.activeNoteId) || state.notes[0] || null;
  }

  function findNoteByTitle(title) {
    const target = title.trim().toLowerCase();
    return state.notes.find(n => n.title.trim().toLowerCase() === target);
  }

  function extractWikilinks(text) {
    const links = [];
    const re = /\[\[([^\]]+)\]\]/g;
    let m;
    while ((m = re.exec(text)) !== null) {
      const raw = m[1].split('|')[0].trim();
      if (raw && !links.includes(raw)) links.push(raw);
    }
    return links;
  }

  function extractTags(text) {
    const tags = new Set();
    const cleaned = text.replace(/```[\s\S]*?```/g, '');
    const re = /(^|\s)#([a-zA-Z0-9_\-\u00C0-\u024F\u1E00-\u1EFF]+)/g;
    let m;
    while ((m = re.exec(cleaned)) !== null) {
      tags.add(m[2].toLowerCase());
    }
    return [...tags];
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // --- Markdown + Wikilink + Callout Parser ---
  function renderMarkdown(md) {
    if (!md) return '<p class="empty-hint">Ghi chú trống. Hãy bắt đầu viết ở khung bên trái...</p>';

    const codeBlocks = [];
    let text = md.replace(/```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g, (_, lang, code) => {
      const idx = codeBlocks.length;
      codeBlocks.push(`<pre><code class="lang-${escapeHtml(lang)}">${escapeHtml(code.replace(/\n$/, ''))}</code></pre>`);
      return `\u0000CODEBLOCK_${idx}\u0000`;
    });

    const lines = text.split('\n');
    const out = [];
    let i = 0;
    let taskCounter = 0;

    function formatInline(str) {
      let s = escapeHtml(str);
      // Inline code
      const inlines = [];
      s = s.replace(/`([^`]+)`/g, (_, c) => {
        const idx = inlines.length;
        inlines.push(`<code>${c}</code>`);
        return `\u0000INLINE_${idx}\u0000`;
      });

      // Wikilinks [[Target]] or [[Target|Alias]]
      s = s.replace(/\[\[([^\]]+)\]\]/g, (_, inner) => {
        const parts = inner.split('|');
        const target = parts[0].trim();
        const label = (parts[1] || parts[0]).trim();
        const exists = !!findNoteByTitle(target);
        const cls = exists ? 'wikilink' : 'wikilink unresolved';
        return `<a class="${cls}" data-wikilink="${escapeHtml(target)}" title="${exists ? 'Mở ghi chú' : 'Nhấp để tạo ghi chú mới'}">${label}</a>`;
      });

      // External links [label](url)
      s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a class="ext-link" href="$2" target="_blank" rel="noopener noreferrer">$1</a>');

      // Bold, Italic, Strike, Highlight
      s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
      s = s.replace(/~~([^~]+)~~/g, '<del>$1</del>');
      s = s.replace(/==([^=]+)==/g, '<mark>$1</mark>');

      // Tags
      s = s.replace(/(^|\s)#([a-zA-Z0-9_\-\u00C0-\u024F\u1E00-\u1EFF]+)/g, '$1<span class="inline-tag" data-tag="$2">#$2</span>');

      s = s.replace(/\u0000INLINE_(\d+)\u0000/g, (_, idx) => inlines[idx]);
      return s;
    }

    while (i < lines.length) {
      const line = lines[i];

      // Code block placeholder
      const cbMatch = line.match(/^\u0000CODEBLOCK_(\d+)\u0000$/);
      if (cbMatch) {
        out.push(codeBlocks[Number(cbMatch[1])]);
        i++;
        continue;
      }

      // Blank line
      if (/^\s*$/.test(line)) {
        i++;
        continue;
      }

      // Horizontal rule
      if (/^(\*{3,}|-{3,}|_{3,})\s*$/.test(line)) {
        out.push('<hr />');
        i++;
        continue;
      }

      // Headings
      const hMatch = line.match(/^(#{1,4})\s+(.+)$/);
      if (hMatch) {
        const level = hMatch[1].length;
        const headingText = hMatch[2].trim();
        const anchorId = 'h-' + headingText.toLowerCase().replace(/[^\w\u00C0-\u1EFF]+/g, '-');
        out.push(`<h${level} id="${anchorId}">${formatInline(headingText)}</h${level}>`);
        i++;
        continue;
      }

      // Callout or Blockquote
      if (line.startsWith('>')) {
        const quoteLines = [];
        while (i < lines.length && lines[i].startsWith('>')) {
          quoteLines.push(lines[i].replace(/^>\s?/, ''));
          i++;
        }
        const calloutMatch = quoteLines[0].match(/^\[!(NOTE|TIP|WARNING|INFO)\]\s*(.*)$/i);
        if (calloutMatch) {
          const kind = calloutMatch[1].toLowerCase();
          const title = calloutMatch[2] || calloutMatch[1].toUpperCase();
          const body = quoteLines.slice(1).map(l => `<p>${formatInline(l)}</p>`).join('');
          const cls = kind === 'tip' ? 'tip' : kind === 'warning' ? 'warning' : '';
          out.push(`<div class="callout ${cls}"><div class="callout-title">${escapeHtml(title)}</div>${body}</div>`);
        } else {
          out.push(`<blockquote>${quoteLines.map(l => `<p>${formatInline(l)}</p>`).join('')}</blockquote>`);
        }
        continue;
      }

      // Table
      if (line.includes('|') && i + 1 < lines.length && /^\s*\|?\s*:?-{2,}/.test(lines[i + 1])) {
        const parseRow = r => r.replace(/^\||\|$/g, '').split('|').map(c => c.trim());
        const headers = parseRow(line);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].includes('|') && !/^\s*$/.test(lines[i])) {
          rows.push(parseRow(lines[i]));
          i++;
        }
        const thead = `<thead><tr>${headers.map(h => `<th>${formatInline(h)}</th>`).join('')}</tr></thead>`;
        const tbody = `<tbody>${rows.map(r => `<tr>${r.map(c => `<td>${formatInline(c)}</td>`).join('')}</tr>`).join('')}</tbody>`;
        out.push(`<table>${thead}${tbody}</table>`);
        continue;
      }

      // Unordered / Task List
      if (/^\s*[-*+]\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
          const rawItem = lines[i].replace(/^\s*[-*+]\s+/, '');
          const taskMatch = rawItem.match(/^\[( |x|X)\]\s+(.*)$/);
          if (taskMatch) {
            const checked = taskMatch[1].toLowerCase() === 'x';
            const tIdx = taskCounter++;
            items.push(`<li class="task-item ${checked ? 'checked' : ''}"><input type="checkbox" data-task-idx="${tIdx}" ${checked ? 'checked' : ''} /><span>${formatInline(taskMatch[2])}</span></li>`);
          } else {
            items.push(`<li>${formatInline(rawItem)}</li>`);
          }
          i++;
        }
        out.push(`<ul>${items.join('')}</ul>`);
        continue;
      }

      // Ordered List
      if (/^\s*\d+\.\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          const rawItem = lines[i].replace(/^\s*\d+\.\s+/, '');
          items.push(`<li>${formatInline(rawItem)}</li>`);
          i++;
        }
        out.push(`<ol>${items.join('')}</ol>`);
        continue;
      }

      // Paragraph
      const paraLines = [];
      while (
        i < lines.length &&
        !/^\s*$/.test(lines[i]) &&
        !/^(#{1,4})\s+/.test(lines[i]) &&
        !lines[i].startsWith('>') &&
        !/^\s*[-*+]\s+/.test(lines[i]) &&
        !/^\s*\d+\.\s+/.test(lines[i]) &&
        !/^\u0000CODEBLOCK_/.test(lines[i])
      ) {
        paraLines.push(lines[i]);
        i++;
      }
      out.push(`<p>${formatInline(paraLines.join(' '))}</p>`);
    }

    return out.join('\n');
  }

  // --- Note Actions ---
  function openNote(noteId) {
    const note = state.notes.find(n => n.id === noteId);
    if (!note) return;
    state.activeNoteId = note.id;
    if (!state.openTabIds.includes(note.id)) {
      state.openTabIds.push(note.id);
    }
    if (graphOpen) toggleGraphView(false);
    saveState();
    renderAll();
  }

  function openOrCreateNoteByTitle(title, folderId = null) {
    const existing = findNoteByTitle(title);
    if (existing) {
      openNote(existing.id);
      return existing;
    }
    const newNote = {
      id: uid('n'),
      title: title.trim() || 'Ghi chú chưa đặt tên',
      folderId: folderId || (state.folders[0]?.id ?? null),
      starred: false,
      updatedAt: Date.now(),
      content: `# ${title.trim()}\n\n`
    };
    state.notes.unshift(newNote);
    openNote(newNote.id);
    showToast(`Đã tạo ghi chú "${newNote.title}"`);
    return newNote;
  }

  function createNewNote(folderId = null) {
    const baseTitle = 'Ghi chú mới';
    let idx = 1;
    let title = baseTitle;
    while (findNoteByTitle(title)) {
      title = `${baseTitle} ${++idx}`;
    }
    const note = {
      id: uid('n'),
      title,
      folderId: folderId || (state.folders[0]?.id ?? null),
      starred: false,
      updatedAt: Date.now(),
      content: ''
    };
    state.notes.unshift(note);
    openNote(note.id);
    el.noteTitleInput.focus();
    el.noteTitleInput.select();
  }

  function createDailyNote() {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const title = `${yyyy}-${mm}-${dd}`;
    let dailyFolder = state.folders.find(f => f.name.toLowerCase().includes('daily'));
    if (!dailyFolder) {
      dailyFolder = { id: uid('f'), name: 'Daily Notes', open: true };
      state.folders.push(dailyFolder);
    }
    const existing = findNoteByTitle(title);
    if (existing) {
      openNote(existing.id);
      return;
    }
    const note = {
      id: uid('n'),
      title,
      folderId: dailyFolder.id,
      starred: false,
      updatedAt: Date.now(),
      content: `# Daily Note — ${title}\n\n## Việc cần làm hôm nay\n- [ ] \n\n## Ghi chép & Ý tưởng\n- \n\n## Tổng kết cuối ngày\n\n#daily`
    };
    state.notes.unshift(note);
    openNote(note.id);
    showToast(`Đã mở Daily Note ${title}`);
  }

  function closeTab(noteId, e) {
    if (e) e.stopPropagation();
    const idx = state.openTabIds.indexOf(noteId);
    if (idx === -1) return;
    state.openTabIds.splice(idx, 1);
    if (state.activeNoteId === noteId) {
      state.activeNoteId = state.openTabIds[idx] || state.openTabIds[idx - 1] || state.notes[0]?.id || null;
      if (state.activeNoteId && !state.openTabIds.includes(state.activeNoteId)) {
        state.openTabIds.push(state.activeNoteId);
      }
    }
    saveState();
    renderAll();
  }

  function deleteActiveNote() {
    const note = getActiveNote();
    if (!note) return;
    if (state.notes.length <= 1) {
      showToast('Không thể xóa ghi chú cuối cùng trong Vault.');
      return;
    }
    if (!confirm(`Bạn có chắc muốn xóa ghi chú "${note.title}"?`)) return;
    state.notes = state.notes.filter(n => n.id !== note.id);
    state.openTabIds = state.openTabIds.filter(id => id !== note.id);
    state.activeNoteId = state.openTabIds[0] || state.notes[0].id;
    if (!state.openTabIds.includes(state.activeNoteId)) {
      state.openTabIds.push(state.activeNoteId);
    }
    saveState(true);
    renderAll();
    showToast('Đã xóa ghi chú');
  }

  function createNewFolder() {
    const name = prompt('Tên thư mục mới:');
    if (!name || !name.trim()) return;
    state.folders.push({ id: uid('f'), name: name.trim(), open: true });
    saveState(true);
    renderFileTree();
  }

  function deleteFolder(folderId, e) {
    e.stopPropagation();
    const folder = state.folders.find(f => f.id === folderId);
    if (!folder) return;
    if (!confirm(`Xóa thư mục "${folder.name}"? Các ghi chú bên trong sẽ chuyển ra ngoài.`)) return;
    state.notes.forEach(n => {
      if (n.folderId === folderId) n.folderId = null;
    });
    state.folders = state.folders.filter(f => f.id !== folderId);
    saveState(true);
    renderAll();
  }

  // --- Rendering ---
  function renderAll() {
    applyTheme(state.theme);
    applyMode(state.mode);
    renderFileTree();
    renderTabs();
    renderActiveNote();
    renderTagsPanel();
    if (el.sidebarSearchInput.value.trim()) renderSearchResults();
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      el.iconSun.classList.remove('hidden');
      el.iconMoon.classList.add('hidden');
    } else {
      el.iconSun.classList.add('hidden');
      el.iconMoon.classList.remove('hidden');
    }
  }

  function applyMode(mode) {
    el.editorContainer.className = `editor-container mode-${mode}`;
    document.querySelectorAll('.mode-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.mode === mode);
    });
  }

  function renderFileTree() {
    el.vaultNameLabel.textContent = state.name;
    el.vaultStats.textContent = `${state.notes.length} ghi chú`;

    // Starred
    const starred = state.notes.filter(n => n.starred);
    el.starredSection.classList.toggle('hidden', starred.length === 0);
    el.starredList.innerHTML = starred.map(n => renderNoteRowHtml(n)).join('');

    // Folders + Root Notes
    let html = '';
    for (const folder of state.folders) {
      const children = state.notes.filter(n => n.folderId === folder.id);
      html += `
        <div class="tree-folder ${folder.open ? 'open' : ''}" data-folder-id="${folder.id}">
          <div class="tree-folder-row" data-toggle-folder="${folder.id}">
            <svg class="folder-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
            <span class="tree-label">${escapeHtml(folder.name)}</span>
            <div class="tree-row-actions">
              <button class="mini-action-btn" data-new-in-folder="${folder.id}" title="Tạo ghi chú trong thư mục">+</button>
              <button class="mini-action-btn" data-del-folder="${folder.id}" title="Xóa thư mục">×</button>
            </div>
          </div>
          <div class="tree-folder-children">
            ${children.length ? children.map(n => renderNoteRowHtml(n)).join('') : '<div class="empty-hint">Trống</div>'}
          </div>
        </div>
      `;
    }

    const rootNotes = state.notes.filter(n => !n.folderId || !state.folders.some(f => f.id === n.folderId));
    html += rootNotes.map(n => renderNoteRowHtml(n)).join('');
    el.fileTree.innerHTML = html;
  }

  function renderNoteRowHtml(note) {
    const active = note.id === state.activeNoteId ? 'active' : '';
    return `
      <div class="tree-note-row ${active}" data-note-id="${note.id}">
        <svg class="note-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
        <span class="tree-label">${escapeHtml(note.title || 'Không tiêu đề')}</span>
      </div>
    `;
  }

  function renderTabs() {
    el.tabsContainer.innerHTML = state.openTabIds
      .map(id => state.notes.find(n => n.id === id))
      .filter(Boolean)
      .map(n => `
        <div class="note-tab ${n.id === state.activeNoteId ? 'active' : ''}" data-tab-id="${n.id}" role="tab">
          <span class="note-tab-title">${escapeHtml(n.title || 'Không tiêu đề')}</span>
          <button class="note-tab-close" data-close-tab="${n.id}" title="Đóng tab">×</button>
        </div>
      `)
      .join('');
  }

  function renderActiveNote() {
    const note = getActiveNote();
    if (!note) return;

    const folder = state.folders.find(f => f.id === note.folderId);
    el.noteBreadcrumbs.innerHTML = `<span>${escapeHtml(state.name)}</span> <span>/</span> ${folder ? `<span>${escapeHtml(folder.name)}</span> <span>/</span>` : ''} <strong>${escapeHtml(note.title || 'Không tiêu đề')}</strong>`;

    if (document.activeElement !== el.noteTitleInput) {
      el.noteTitleInput.value = note.title;
    }
    if (document.activeElement !== el.markdownEditor) {
      el.markdownEditor.value = note.content;
    }

    el.btnStarNote.classList.toggle('active', !!note.starred);
    el.btnStarNote.querySelector('polygon').setAttribute('fill', note.starred ? 'currentColor' : 'none');

    renderPreviewAndInspector(note);
  }

  function renderPreviewAndInspector(note) {
    el.markdownPreview.innerHTML = renderMarkdown(note.content);

    // Stats
    const words = note.content.trim() ? note.content.trim().split(/\s+/).length : 0;
    const chars = note.content.length;
    const outgoing = extractWikilinks(note.content);
    el.statusWords.textContent = `${words} từ`;
    el.statusChars.textContent = `${chars} ký tự`;
    el.statusLinks.textContent = `${outgoing.length} liên kết`;

    // Backlinks & Unlinked Mentions
    const targetLower = note.title.trim().toLowerCase();
    const backlinks = [];
    const unlinked = [];

    for (const other of state.notes) {
      if (other.id === note.id) continue;
      const links = extractWikilinks(other.content).map(l => l.toLowerCase());
      if (links.includes(targetLower)) {
        const line = other.content.split('\n').find(l => l.toLowerCase().includes(`[[${targetLower}`)) || other.content.slice(0, 90);
        backlinks.push({ note: other, snippet: line });
      } else if (targetLower.length >= 3 && other.content.toLowerCase().includes(targetLower)) {
        const line = other.content.split('\n').find(l => l.toLowerCase().includes(targetLower)) || '';
        unlinked.push({ note: other, snippet: line });
      }
    }

    el.backlinksCount.textContent = backlinks.length;
    el.backlinksList.innerHTML = backlinks.length
      ? backlinks.map(b => `
          <div class="backlink-card" data-open-note="${b.note.id}">
            <div class="backlink-title">${escapeHtml(b.note.title)}</div>
            <div class="backlink-snippet">${escapeHtml(b.snippet.slice(0, 110))}</div>
          </div>
        `).join('')
      : '<div class="empty-hint">Chưa có ghi chú nào liên kết đến đây.</div>';

    el.unlinkedCount.textContent = unlinked.length;
    el.unlinkedList.innerHTML = unlinked.length
      ? unlinked.map(u => `
          <div class="backlink-card" data-open-note="${u.note.id}">
            <div class="backlink-title">${escapeHtml(u.note.title)}</div>
            <div class="backlink-snippet">${escapeHtml(u.snippet.slice(0, 110))}</div>
          </div>
        `).join('')
      : '<div class="empty-hint">Không có đề cập chưa liên kết.</div>';

    el.outgoingCount.textContent = outgoing.length;
    el.outgoingList.innerHTML = outgoing.length
      ? outgoing.map(title => {
          const target = findNoteByTitle(title);
          return `
            <div class="backlink-card" data-open-wikilink="${escapeHtml(title)}">
              <div class="backlink-title">${escapeHtml(title)}</div>
              <div class="backlink-snippet">${target ? 'Đã tồn tại trong Vault' : 'Chưa tạo — nhấp để tạo mới'}</div>
            </div>
          `;
        }).join('')
      : '<div class="empty-hint">Chưa có liên kết đi.</div>';

    // Outline
    const headings = [];
    note.content.split('\n').forEach(line => {
      const m = line.match(/^(#{1,3})\s+(.+)$/);
      if (m) {
        headings.push({
          level: m[1].length,
          text: m[2].trim(),
          anchor: 'h-' + m[2].trim().toLowerCase().replace(/[^\w\u00C0-\u1EFF]+/g, '-')
        });
      }
    });
    el.outlineList.innerHTML = headings.length
      ? headings.map(h => `<div class="outline-item lvl-${h.level}" data-scroll-id="${escapeHtml(h.anchor)}">${escapeHtml(h.text)}</div>`).join('')
      : '<div class="empty-hint">Thêm tiêu đề (#, ##) để tạo mục lục.</div>';

    renderLocalGraph(note);
  }

  function renderTagsPanel() {
    const tagMap = new Map();
    for (const note of state.notes) {
      for (const t of extractTags(note.content)) {
        tagMap.set(t, (tagMap.get(t) || 0) + 1);
      }
    }
    const sorted = [...tagMap.entries()].sort((a, b) => b[1] - a[1]);
    el.tagsList.innerHTML = sorted.length
      ? sorted.map(([tag, count]) => `<button class="tag-chip" data-filter-tag="${escapeHtml(tag)}">#${escapeHtml(tag)} <span>(${count})</span></button>`).join('')
      : '<div class="empty-hint">Chưa có #tag nào.</div>';
  }

  function renderSearchResults() {
    const q = el.sidebarSearchInput.value.trim().toLowerCase();
    if (!q) {
      el.searchResults.innerHTML = '<div class="empty-hint">Nhập từ khóa hoặc #tag để tìm kiếm...</div>';
      return;
    }
    const hits = state.notes.filter(n =>
      n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q)
    );
    el.searchResults.innerHTML = hits.length
      ? hits.map(n => {
          const idx = n.content.toLowerCase().indexOf(q);
          const snippet = idx >= 0
            ? n.content.slice(Math.max(0, idx - 30), idx + 80)
            : n.content.slice(0, 90);
          return `
            <div class="search-hit" data-open-note="${n.id}">
              <div class="search-hit-title">${escapeHtml(n.title)}</div>
              <div class="search-hit-snippet">${escapeHtml(snippet)}</div>
            </div>
          `;
        }).join('')
      : '<div class="empty-hint">Không tìm thấy kết quả phù hợp.</div>';
  }

  // --- Local Graph (Mini Canvas) ---
  function renderLocalGraph(centerNote) {
    const canvas = el.localGraphCanvas;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth || 248;
    const h = 170;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const outgoingTitles = extractWikilinks(centerNote.content);
    const neighbors = [];
    const seenIds = new Set([centerNote.id]);

    for (const t of outgoingTitles) {
      const target = findNoteByTitle(t);
      if (target && !seenIds.has(target.id)) {
        seenIds.add(target.id);
        neighbors.push(target);
      }
    }
    for (const other of state.notes) {
      if (seenIds.has(other.id)) continue;
      const links = extractWikilinks(other.content).map(l => l.toLowerCase());
      if (links.includes(centerNote.title.toLowerCase())) {
        seenIds.add(other.id);
        neighbors.push(other);
      }
    }

    const styles = getComputedStyle(document.documentElement);
    const accent = styles.getPropertyValue('--accent').trim();
    const linkCol = styles.getPropertyValue('--link-color').trim();
    const textCol = styles.getPropertyValue('--text-secondary').trim();
    const lineCol = styles.getPropertyValue('--border-strong').trim();

    const cx = w / 2;
    const cy = h / 2;
    const radius = Math.min(w, h) * 0.34;

    const positions = neighbors.map((n, idx) => {
      const angle = (idx / Math.max(1, neighbors.length)) * Math.PI * 2 - Math.PI / 2;
      return {
        note: n,
        x: cx + Math.cos(angle) * radius,
        y: cy + Math.sin(angle) * radius
      };
    });

    canvas._localNodes = positions;

    ctx.strokeStyle = lineCol;
    ctx.lineWidth = 1.2;
    for (const p of positions) {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    }

    // Center node
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(cx, cy, 6.5, 0, Math.PI * 2);
    ctx.fill();

    // Neighbor nodes
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'center';
    for (const p of positions) {
      ctx.fillStyle = linkCol;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = textCol;
      const label = p.note.title.length > 16 ? p.note.title.slice(0, 15) + '…' : p.note.title;
      ctx.fillText(label, p.x, p.y + 15);
    }
  }

  // --- Full Interactive Knowledge Graph ---
  let graphAnimId = null;
  let graphNodes = [];
  let graphEdges = [];
  let graphCam = { x: 0, y: 0, zoom: 1 };
  let graphDrag = { node: null, panning: false, sx: 0, sy: 0, moved: false };
  let graphHoveredNode = null;

  function toggleGraphView(force) {
    graphOpen = typeof force === 'boolean' ? force : !graphOpen;
    el.graphWorkspace.classList.toggle('hidden', !graphOpen);
    document.getElementById('btn-graph-view').classList.toggle('active', graphOpen);
    if (graphOpen) {
      buildGraphData();
      startGraphLoop();
    } else {
      cancelAnimationFrame(graphAnimId);
    }
  }

  function buildGraphData() {
    const filter = el.graphFilterInput.value.trim().toLowerCase();
    const showOrphans = el.graphShowOrphans.checked;

    const rawEdges = [];
    const degreeMap = new Map();

    for (const note of state.notes) {
      const links = extractWikilinks(note.content);
      for (const title of links) {
        const target = findNoteByTitle(title);
        if (target && target.id !== note.id) {
          rawEdges.push({ sourceId: note.id, targetId: target.id });
          degreeMap.set(note.id, (degreeMap.get(note.id) || 0) + 1);
          degreeMap.set(target.id, (degreeMap.get(target.id) || 0) + 1);
        }
      }
    }

    const filteredNotes = state.notes.filter(n => {
      if (!showOrphans && !degreeMap.get(n.id)) return false;
      if (!filter) return true;
      return n.title.toLowerCase().includes(filter) || n.content.toLowerCase().includes(filter);
    });

    const idSet = new Set(filteredNotes.map(n => n.id));
    const w = el.graphCanvas.clientWidth || 800;
    const h = el.graphCanvas.clientHeight || 600;

    graphNodes = filteredNotes.map((n, i) => {
      const angle = (i / Math.max(1, filteredNotes.length)) * Math.PI * 2;
      const spread = 120 + (i % 3) * 45;
      return {
        id: n.id,
        title: n.title,
        degree: degreeMap.get(n.id) || 0,
        x: w / 2 + Math.cos(angle) * spread,
        y: h / 2 + Math.sin(angle) * spread,
        vx: 0,
        vy: 0
      };
    });

    const nodeById = new Map(graphNodes.map(n => [n.id, n]));
    graphEdges = rawEdges
      .filter(e => idSet.has(e.sourceId) && idSet.has(e.targetId))
      .map(e => ({ source: nodeById.get(e.sourceId), target: nodeById.get(e.targetId) }));

    el.graphStats.textContent = `${graphNodes.length} nút · ${graphEdges.length} liên kết`;
  }

  function startGraphLoop() {
    cancelAnimationFrame(graphAnimId);
    const canvas = el.graphCanvas;
    const ctx = canvas.getContext('2d');

    function step() {
      if (!graphOpen) return;
      const dpr = window.devicePixelRatio || 1;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }

      // Physics
      const repulsion = 2400;
      const springLen = 115;
      const springK = 0.03;
      const gravity = 0.015;

      for (let i = 0; i < graphNodes.length; i++) {
        const a = graphNodes[i];
        if (a === graphDrag.node) continue;

        // Center gravity
        a.vx += (w / 2 - a.x) * gravity * 0.1;
        a.vy += (h / 2 - a.y) * gravity * 0.1;

        for (let j = i + 1; j < graphNodes.length; j++) {
          const b = graphNodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const distSq = Math.max(100, dx * dx + dy * dy);
          const dist = Math.sqrt(distSq);
          const force = repulsion / distSq;
          const fx = (dx / dist) * force;
          const fy = (dy / dist) * force;
          a.vx -= fx;
          a.vy -= fy;
          if (b !== graphDrag.node) {
            b.vx += fx;
            b.vy += fy;
          }
        }
      }

      for (const e of graphEdges) {
        const dx = e.target.x - e.source.x;
        const dy = e.target.y - e.source.y;
        const dist = Math.max(1, Math.sqrt(dx * dx + dy * dy));
        const force = (dist - springLen) * springK;
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;
        if (e.source !== graphDrag.node) {
          e.source.vx += fx;
          e.source.vy += fy;
        }
        if (e.target !== graphDrag.node) {
          e.target.vx -= fx;
          e.target.vy -= fy;
        }
      }

      for (const n of graphNodes) {
        if (n === graphDrag.node) continue;
        n.vx *= 0.85;
        n.vy *= 0.85;
        n.x += n.vx;
        n.y += n.vy;
      }

      // Draw
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);
      ctx.translate(graphCam.x, graphCam.y);
      ctx.scale(graphCam.zoom, graphCam.zoom);

      const styles = getComputedStyle(document.documentElement);
      const accent = styles.getPropertyValue('--accent').trim();
      const linkCol = styles.getPropertyValue('--link-color').trim();
      const textCol = styles.getPropertyValue('--text-primary').trim();
      const mutedCol = styles.getPropertyValue('--text-muted').trim();
      const lineCol = styles.getPropertyValue('--border-strong').trim();

      const connectedToHovered = new Set();
      if (graphHoveredNode) {
        connectedToHovered.add(graphHoveredNode.id);
        graphEdges.forEach(e => {
          if (e.source === graphHoveredNode) connectedToHovered.add(e.target.id);
          if (e.target === graphHoveredNode) connectedToHovered.add(e.source.id);
        });
      }

      // Edges
      for (const e of graphEdges) {
        const isHighlighted = graphHoveredNode && (e.source === graphHoveredNode || e.target === graphHoveredNode);
        ctx.strokeStyle = isHighlighted ? accent : lineCol;
        ctx.globalAlpha = graphHoveredNode ? (isHighlighted ? 0.95 : 0.15) : 0.65;
        ctx.lineWidth = isHighlighted ? 2 : 1.2;
        ctx.beginPath();
        ctx.moveTo(e.source.x, e.source.y);
        ctx.lineTo(e.target.x, e.target.y);
        ctx.stroke();
      }

      // Nodes
      ctx.font = '12px Inter, sans-serif';
      ctx.textAlign = 'center';
      for (const n of graphNodes) {
        const isActive = n.id === state.activeNoteId;
        const isFocus = !graphHoveredNode || connectedToHovered.has(n.id);
        ctx.globalAlpha = isFocus ? 1 : 0.22;

        const r = 5 + Math.min(8, n.degree * 1.6);
        ctx.fillStyle = isActive || n === graphHoveredNode ? accent : linkCol;
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isFocus ? textCol : mutedCol;
        ctx.fillText(n.title, n.x, n.y + r + 14);
      }

      ctx.restore();
      graphAnimId = requestAnimationFrame(step);
    }

    graphAnimId = requestAnimationFrame(step);
  }

  function screenToWorld(clientX, clientY) {
    const rect = el.graphCanvas.getBoundingClientRect();
    return {
      x: (clientX - rect.left - graphCam.x) / graphCam.zoom,
      y: (clientY - rect.top - graphCam.y) / graphCam.zoom
    };
  }

  function findGraphNodeAt(wx, wy) {
    for (let i = graphNodes.length - 1; i >= 0; i--) {
      const n = graphNodes[i];
      const r = 8 + Math.min(8, n.degree * 1.6);
      const dx = wx - n.x;
      const dy = wy - n.y;
      if (dx * dx + dy * dy <= r * r) return n;
    }
    return null;
  }

  // --- Wikilink Autocomplete ---
  function checkWikilinkTrigger() {
    const pos = el.markdownEditor.selectionStart;
    const before = el.markdownEditor.value.slice(0, pos);
    const match = before.match(/\[\[([^\]\n]*)$/);
    if (!match) {
      hideWikilinkPopup();
      return;
    }
    wikilinkQuery = {
      query: match[1],
      start: pos - match[1].length
    };
    const q = match[1].toLowerCase();
    const candidates = state.notes
      .filter(n => n.title.toLowerCase().includes(q))
      .slice(0, 8);

    if (candidates.length === 0) {
      el.wikilinkPopup.innerHTML = `<div class="wikilink-option selected" data-insert-link="${escapeHtml(match[1])}"><span>Tạo "${escapeHtml(match[1] || 'Ghi chú mới')}"</span><small>Mới</small></div>`;
    } else {
      wikilinkSelectedIdx = Math.min(wikilinkSelectedIdx, candidates.length - 1);
      el.wikilinkPopup.innerHTML = candidates.map((n, idx) => `
        <div class="wikilink-option ${idx === wikilinkSelectedIdx ? 'selected' : ''}" data-insert-link="${escapeHtml(n.title)}">
          <span>${escapeHtml(n.title)}</span>
          <small>Note</small>
        </div>
      `).join('');
    }
    el.wikilinkPopup.classList.remove('hidden');
  }

  function hideWikilinkPopup() {
    wikilinkQuery = null;
    wikilinkSelectedIdx = 0;
    el.wikilinkPopup.classList.add('hidden');
  }

  function insertWikilinkChoice(title) {
    if (!wikilinkQuery) return;
    const val = el.markdownEditor.value;
    const pos = el.markdownEditor.selectionStart;
    const prefix = val.slice(0, wikilinkQuery.start);
    const suffix = val.slice(pos);
    const closing = suffix.startsWith(']]') ? '' : ']]';
    const nextVal = prefix + title + closing + suffix;
    el.markdownEditor.value = nextVal;
    const newCursor = prefix.length + title.length + 2;
    el.markdownEditor.setSelectionRange(newCursor, newCursor);
    hideWikilinkPopup();
    onEditorInput();
  }

  // --- Editor Formatting ---
  function applyFormat(fmt) {
    const ta = el.markdownEditor;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const sel = ta.value.slice(start, end);
    let replacement = '';
    let cursorOffset = 0;

    switch (fmt) {
      case 'bold':
        replacement = `**${sel || 'văn bản'}**`;
        cursorOffset = sel ? replacement.length : 2;
        break;
      case 'italic':
        replacement = `*${sel || 'văn bản'}*`;
        cursorOffset = sel ? replacement.length : 1;
        break;
      case 'code':
        replacement = `\`${sel || 'code'}\``;
        cursorOffset = sel ? replacement.length : 1;
        break;
      case 'h2':
        replacement = `\n## ${sel || 'Tiêu đề'}\n`;
        cursorOffset = replacement.length - 1;
        break;
      case 'quote':
        replacement = `\n> [!NOTE] Ghi chú\n> ${sel || 'Nội dung...'}\n`;
        cursorOffset = replacement.length - 1;
        break;
      case 'task':
        replacement = `\n- [ ] ${sel || 'Việc cần làm'}`;
        cursorOffset = replacement.length;
        break;
      case 'wikilink':
        replacement = `[[${sel || ''}]]`;
        cursorOffset = sel ? replacement.length : 2;
        break;
    }

    ta.setRangeText(replacement, start, end, 'end');
    ta.focus();
    if (!sel) ta.setSelectionRange(start + cursorOffset, start + cursorOffset);
    onEditorInput();
    if (fmt === 'wikilink' && !sel) checkWikilinkTrigger();
  }

  function onEditorInput() {
    const note = getActiveNote();
    if (!note) return;
    note.content = el.markdownEditor.value;
    note.updatedAt = Date.now();
    saveState();
    renderPreviewAndInspector(note);
    renderTagsPanel();
  }

  // --- Command Palette ---
  function openCommandPalette() {
    el.commandModal.classList.remove('hidden');
    el.commandInput.value = '';
    commandSelectedIdx = 0;
    renderCommandResults();
    el.commandInput.focus();
  }

  function closeCommandPalette() {
    el.commandModal.classList.add('hidden');
  }

  function getCommandItems(q) {
    const query = q.trim().toLowerCase();
    const commands = [
      { type: 'cmd', label: 'Tạo ghi chú mới', meta: 'Ctrl+N', action: () => createNewNote() },
      { type: 'cmd', label: 'Mở Daily Note hôm nay', meta: 'Hôm nay', action: () => createDailyNote() },
      { type: 'cmd', label: 'Mở Knowledge Graph', meta: 'Ctrl+G', action: () => toggleGraphView(true) },
      { type: 'cmd', label: 'Đổi giao diện Sáng / Tối', meta: 'Theme', action: () => toggleTheme() },
      { type: 'cmd', label: 'Quản lý Vault (Import / Export)', meta: 'Backup', action: () => openVaultModal() }
    ];

    const noteItems = state.notes
      .filter(n => !query || n.title.toLowerCase().includes(query) || n.content.toLowerCase().includes(query))
      .slice(0, 10)
      .map(n => ({
        type: 'note',
        label: n.title || 'Không tiêu đề',
        meta: state.folders.find(f => f.id === n.folderId)?.name || 'Root',
        action: () => openNote(n.id)
      }));

    const filteredCmds = commands.filter(c => !query || c.label.toLowerCase().includes(query));
    const items = [...noteItems, ...filteredCmds];

    if (query && !findNoteByTitle(query)) {
      items.unshift({
        type: 'create',
        label: `Tạo ghi chú "${q.trim()}"`,
        meta: 'Ghi chú mới',
        action: () => openOrCreateNoteByTitle(q.trim())
      });
    }
    return items;
  }

  function renderCommandResults() {
    const items = getCommandItems(el.commandInput.value);
    commandSelectedIdx = Math.max(0, Math.min(commandSelectedIdx, items.length - 1));
    el.commandResults.innerHTML = items.map((item, idx) => `
      <div class="command-item ${idx === commandSelectedIdx ? 'selected' : ''}" data-cmd-idx="${idx}">
        <span>${escapeHtml(item.label)}</span>
        <span class="command-item-meta">${escapeHtml(item.meta)}</span>
      </div>
    `).join('');
    el.commandResults._items = items;
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(state.theme);
    saveState();
    const note = getActiveNote();
    if (note) renderLocalGraph(note);
  }

  function openVaultModal() {
    el.vaultModal.classList.remove('hidden');
  }

  // --- Vault Import / Export ---
  function exportCurrentNoteMd() {
    const note = getActiveNote();
    if (!note) return;
    downloadFile(`${note.title || 'note'}.md`, note.content, 'text/markdown;charset=utf-8');
    showToast(`Đã tải xuống ${note.title}.md`);
  }

  function exportVaultJson() {
    const date = new Date().toISOString().slice(0, 10);
    downloadFile(`second-brain-backup-${date}.json`, JSON.stringify(state, null, 2), 'application/json');
    showToast('Đã xuất bản sao lưu Vault (.json)');
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function importMarkdownFiles(fileList) {
    let count = 0;
    for (const file of fileList) {
      const text = await file.text();
      const title = file.name.replace(/\.(md|markdown|txt)$/i, '');
      const existing = findNoteByTitle(title);
      if (existing) {
        existing.content = text;
        existing.updatedAt = Date.now();
      } else {
        state.notes.unshift({
          id: uid('n'),
          title,
          folderId: state.folders[0]?.id ?? null,
          starred: false,
          updatedAt: Date.now(),
          content: text
        });
      }
      count++;
    }
    saveState(true);
    renderAll();
    el.vaultModal.classList.add('hidden');
    showToast(`Đã nhập ${count} file Markdown vào Vault`);
  }

  async function openLocalDirectory() {
    if (!window.showDirectoryPicker) {
      showToast('Trình duyệt này chưa hỗ trợ File System Access API. Hãy dùng Import .md.');
      return;
    }
    try {
      const dirHandle = await window.showDirectoryPicker();
      let imported = 0;
      const folderId = uid('f');
      state.folders.push({ id: folderId, name: dirHandle.name, open: true });

      for await (const entry of dirHandle.values()) {
        if (entry.kind === 'file' && /\.(md|markdown)$/i.test(entry.name)) {
          const file = await entry.getFile();
          const text = await file.text();
          const title = entry.name.replace(/\.(md|markdown)$/i, '');
          state.notes.unshift({
            id: uid('n'),
            title,
            folderId,
            starred: false,
            updatedAt: file.lastModified || Date.now(),
            content: text
          });
          imported++;
        }
      }
      saveState(true);
      renderAll();
      el.vaultModal.classList.add('hidden');
      showToast(`Đã nạp ${imported} ghi chú từ thư mục "${dirHandle.name}"`);
    } catch (e) {
      if (e.name !== 'AbortError') showToast('Không thể đọc thư mục.');
    }
  }

  // --- Event Listeners ---
  function bindEvents() {
    // Ribbon
    document.getElementById('btn-toggle-left').addEventListener('click', () => {
      leftCollapsed = !leftCollapsed;
      el.leftSidebar.classList.toggle('collapsed', leftCollapsed);
      document.getElementById('btn-toggle-left').classList.toggle('active', !leftCollapsed);
    });
    document.getElementById('btn-toggle-right').addEventListener('click', () => {
      rightCollapsed = !rightCollapsed;
      el.rightSidebar.classList.toggle('collapsed', rightCollapsed);
      document.getElementById('btn-toggle-right').classList.toggle('active', !rightCollapsed);
    });
    document.getElementById('btn-mobile-menu').addEventListener('click', () => {
      leftCollapsed = !leftCollapsed;
      el.leftSidebar.classList.toggle('collapsed', leftCollapsed);
    });
    document.getElementById('btn-quick-search').addEventListener('click', openCommandPalette);
    document.getElementById('btn-graph-view').addEventListener('click', () => toggleGraphView());
    document.getElementById('btn-close-graph').addEventListener('click', () => toggleGraphView(false));
    document.getElementById('btn-daily-note').addEventListener('click', createDailyNote);
    document.getElementById('btn-new-note-ribbon').addEventListener('click', () => createNewNote());
    document.getElementById('btn-new-note').addEventListener('click', () => createNewNote());
    document.getElementById('btn-new-folder').addEventListener('click', createNewFolder);
    document.getElementById('btn-theme-toggle').addEventListener('click', toggleTheme);
    document.getElementById('btn-vault-sync').addEventListener('click', openVaultModal);
    document.getElementById('btn-close-vault-modal').addEventListener('click', () => el.vaultModal.classList.add('hidden'));

    // Sidebar tabs
    document.querySelectorAll('.sidebar-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.sidebar-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.sidebar-panel').forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(`panel-${tab.dataset.panel}`).classList.add('active');
        if (tab.dataset.panel === 'search') el.sidebarSearchInput.focus();
      });
    });

    document.querySelectorAll('.right-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.right-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.right-panel').forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(`rpanel-${tab.dataset.rpanel}`).classList.add('active');
      });
    });

    // File tree delegation
    el.leftSidebar.addEventListener('click', e => {
      const newInFolder = e.target.closest('[data-new-in-folder]');
      if (newInFolder) {
        e.stopPropagation();
        createNewNote(newInFolder.dataset.newInFolder);
        return;
      }
      const delFolder = e.target.closest('[data-del-folder]');
      if (delFolder) {
        deleteFolder(delFolder.dataset.delFolder, e);
        return;
      }
      const toggleFolder = e.target.closest('[data-toggle-folder]');
      if (toggleFolder) {
        const f = state.folders.find(x => x.id === toggleFolder.dataset.toggleFolder);
        if (f) {
          f.open = !f.open;
          saveState();
          renderFileTree();
        }
        return;
      }
      const noteRow = e.target.closest('[data-note-id]');
      if (noteRow) {
        openNote(noteRow.dataset.noteId);
        return;
      }
      const searchHit = e.target.closest('[data-open-note]');
      if (searchHit) {
        openNote(searchHit.dataset.openNote);
        return;
      }
      const tagChip = e.target.closest('[data-filter-tag]');
      if (tagChip) {
        document.querySelector('[data-panel="search"]').click();
        el.sidebarSearchInput.value = `#${tagChip.dataset.filterTag}`;
        renderSearchResults();
      }
    });

    el.sidebarSearchInput.addEventListener('input', renderSearchResults);

    // Tabs delegation
    el.tabsContainer.addEventListener('click', e => {
      const closeBtn = e.target.closest('[data-close-tab]');
      if (closeBtn) {
        closeTab(closeBtn.dataset.closeTab, e);
        return;
      }
      const tab = e.target.closest('[data-tab-id]');
      if (tab) openNote(tab.dataset.tabId);
    });

    // Mode switcher
    document.querySelectorAll('.mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.mode = btn.dataset.mode;
        applyMode(state.mode);
        saveState();
      });
    });

    // Note controls
    el.btnStarNote.addEventListener('click', () => {
      const note = getActiveNote();
      if (!note) return;
      note.starred = !note.starred;
      saveState(true);
      renderAll();
    });
    document.getElementById('btn-export-md').addEventListener('click', exportCurrentNoteMd);
    document.getElementById('btn-delete-note').addEventListener('click', deleteActiveNote);

    // Title & Editor
    el.noteTitleInput.addEventListener('input', () => {
      const note = getActiveNote();
      if (!note) return;
      note.title = el.noteTitleInput.value;
      note.updatedAt = Date.now();
      saveState();
      renderFileTree();
      renderTabs();
      renderPreviewAndInspector(note);
    });

    el.markdownEditor.addEventListener('input', () => {
      onEditorInput();
      checkWikilinkTrigger();
    });

    el.markdownEditor.addEventListener('keydown', e => {
      if (!el.wikilinkPopup.classList.contains('hidden')) {
        const opts = el.wikilinkPopup.querySelectorAll('.wikilink-option');
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          wikilinkSelectedIdx = (wikilinkSelectedIdx + 1) % opts.length;
          checkWikilinkTrigger();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          wikilinkSelectedIdx = (wikilinkSelectedIdx - 1 + opts.length) % opts.length;
          checkWikilinkTrigger();
        } else if (e.key === 'Enter' || e.key === 'Tab') {
          e.preventDefault();
          const chosen = opts[wikilinkSelectedIdx];
          if (chosen) insertWikilinkChoice(chosen.dataset.insertLink);
        } else if (e.key === 'Escape') {
          hideWikilinkPopup();
        }
      } else if (e.key === 'Tab') {
        e.preventDefault();
        const s = el.markdownEditor.selectionStart;
        el.markdownEditor.setRangeText('  ', s, el.markdownEditor.selectionEnd, 'end');
        onEditorInput();
      }
    });

    el.wikilinkPopup.addEventListener('click', e => {
      const opt = e.target.closest('.wikilink-option');
      if (opt) insertWikilinkChoice(opt.dataset.insertLink);
    });

    // Format bar
    document.querySelectorAll('.format-bar button').forEach(btn => {
      btn.addEventListener('click', () => applyFormat(btn.dataset.fmt));
    });

    // Preview clicks (wikilinks, tags, checkboxes)
    el.markdownPreview.addEventListener('click', e => {
      const wl = e.target.closest('a.wikilink');
      if (wl) {
        e.preventDefault();
        openOrCreateNoteByTitle(wl.dataset.wikilink);
        return;
      }
      const tag = e.target.closest('.inline-tag');
      if (tag) {
        if (leftCollapsed) {
          leftCollapsed = false;
          el.leftSidebar.classList.remove('collapsed');
        }
        document.querySelector('[data-panel="search"]').click();
        el.sidebarSearchInput.value = `#${tag.dataset.tag}`;
        renderSearchResults();
        return;
      }
      const cb = e.target.closest('input[type="checkbox"][data-task-idx]');
      if (cb) {
        const targetIdx = Number(cb.dataset.taskIdx);
        const note = getActiveNote();
        if (!note) return;
        let currentIdx = 0;
        const lines = note.content.split('\n').map(line => {
          const m = line.match(/^(\s*[-*+]\s+\[)( |x|X)(\]\s+.*)$/);
          if (m) {
            if (currentIdx === targetIdx) {
              currentIdx++;
              return `${m[1]}${cb.checked ? 'x' : ' '}${m[3]}`;
            }
            currentIdx++;
          }
          return line;
        });
        note.content = lines.join('\n');
        el.markdownEditor.value = note.content;
        saveState();
        renderPreviewAndInspector(note);
      }
    });

    // Right sidebar clicks
    el.rightSidebar.addEventListener('click', e => {
      const openNoteEl = e.target.closest('[data-open-note]');
      if (openNoteEl) {
        openNote(openNoteEl.dataset.openNote);
        return;
      }
      const openWlEl = e.target.closest('[data-open-wikilink]');
      if (openWlEl) {
        openOrCreateNoteByTitle(openWlEl.dataset.openWikilink);
        return;
      }
      const outlineItem = e.target.closest('[data-scroll-id]');
      if (outlineItem) {
        const target = el.markdownPreview.querySelector(`#${CSS.escape(outlineItem.dataset.scrollId)}`);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    el.localGraphCanvas.addEventListener('click', e => {
      const rect = el.localGraphCanvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const nodes = el.localGraphCanvas._localNodes || [];
      for (const n of nodes) {
        if (Math.hypot(x - n.x, y - n.y) <= 14) {
          openNote(n.note.id);
          break;
        }
      }
    });

    // Full Graph events
    el.graphFilterInput.addEventListener('input', buildGraphData);
    el.graphShowOrphans.addEventListener('change', buildGraphData);
    document.getElementById('btn-graph-reset').addEventListener('click', () => {
      graphCam = { x: 0, y: 0, zoom: 1 };
    });

    el.graphCanvas.addEventListener('mousedown', e => {
      const world = screenToWorld(e.clientX, e.clientY);
      const hit = findGraphNodeAt(world.x, world.y);
      graphDrag = { node: hit, panning: !hit, sx: e.clientX, sy: e.clientY, moved: false };
    });

    window.addEventListener('mousemove', e => {
      if (!graphOpen) return;
      if (graphDrag.node) {
        const world = screenToWorld(e.clientX, e.clientY);
        graphDrag.node.x = world.x;
        graphDrag.node.y = world.y;
        graphDrag.moved = true;
      } else if (graphDrag.panning) {
        graphCam.x += e.clientX - graphDrag.sx;
        graphCam.y += e.clientY - graphDrag.sy;
        graphDrag.sx = e.clientX;
        graphDrag.sy = e.clientY;
        graphDrag.moved = true;
      } else {
        const world = screenToWorld(e.clientX, e.clientY);
        graphHoveredNode = findGraphNodeAt(world.x, world.y);
        el.graphCanvas.style.cursor = graphHoveredNode ? 'pointer' : 'grab';
      }
    });

    window.addEventListener('mouseup', () => {
      if (graphOpen && graphDrag.node && !graphDrag.moved) {
        openNote(graphDrag.node.id);
      }
      graphDrag = { node: null, panning: false, sx: 0, sy: 0, moved: false };
    });

    el.graphCanvas.addEventListener('wheel', e => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.09 : 0.92;
      const rect = el.graphCanvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      graphCam.x = mx - (mx - graphCam.x) * factor;
      graphCam.y = my - (my - graphCam.y) * factor;
      graphCam.zoom = Math.max(0.25, Math.min(3, graphCam.zoom * factor));
    }, { passive: false });

    // Command Palette
    el.commandModal.addEventListener('click', e => {
      if (e.target === el.commandModal) closeCommandPalette();
    });
    el.commandInput.addEventListener('input', () => {
      commandSelectedIdx = 0;
      renderCommandResults();
    });
    el.commandInput.addEventListener('keydown', e => {
      const items = el.commandResults._items || [];
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        commandSelectedIdx = (commandSelectedIdx + 1) % Math.max(1, items.length);
        renderCommandResults();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        commandSelectedIdx = (commandSelectedIdx - 1 + Math.max(1, items.length)) % Math.max(1, items.length);
        renderCommandResults();
      } else if (e.key === 'Enter' && items[commandSelectedIdx]) {
        e.preventDefault();
        items[commandSelectedIdx].action();
        closeCommandPalette();
      } else if (e.key === 'Escape') {
        closeCommandPalette();
      }
    });
    el.commandResults.addEventListener('click', e => {
      const item = e.target.closest('[data-cmd-idx]');
      if (!item) return;
      const items = el.commandResults._items || [];
      const chosen = items[Number(item.dataset.cmdIdx)];
      if (chosen) {
        chosen.action();
        closeCommandPalette();
      }
    });

    // Vault Modal
    el.vaultModal.addEventListener('click', e => {
      if (e.target === el.vaultModal) el.vaultModal.classList.add('hidden');
    });
    document.getElementById('btn-import-md').addEventListener('click', () => document.getElementById('input-import-md').click());
    document.getElementById('input-import-md').addEventListener('change', e => {
      if (e.target.files.length) importMarkdownFiles(e.target.files);
      e.target.value = '';
    });
    document.getElementById('btn-export-vault').addEventListener('click', exportVaultJson);
    document.getElementById('btn-import-json').addEventListener('click', () => document.getElementById('input-import-json').click());
    document.getElementById('input-import-json').addEventListener('change', async e => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        if (!Array.isArray(parsed.notes)) throw new Error('Invalid vault');
        state = parsed;
        saveState(true);
        renderAll();
        el.vaultModal.classList.add('hidden');
        showToast('Đã khôi phục Vault thành công');
      } catch {
        showToast('File JSON không hợp lệ');
      }
      e.target.value = '';
    });
    document.getElementById('btn-open-local-dir').addEventListener('click', openLocalDirectory);
    document.getElementById('btn-reset-demo').addEventListener('click', () => {
      if (!confirm('Khôi phục toàn bộ dữ liệu mẫu ban đầu? Các ghi chú hiện tại sẽ bị thay thế.')) return;
      state = structuredClone(DEFAULT_VAULT);
      saveState(true);
      renderAll();
      el.vaultModal.classList.add('hidden');
      showToast('Đã khôi phục dữ liệu mẫu');
    });

    // Global Shortcuts
    window.addEventListener('keydown', e => {
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openCommandPalette();
      } else if (mod && e.key.toLowerCase() === 'g') {
        e.preventDefault();
        toggleGraphView();
      } else if (mod && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        createNewNote();
      } else if (mod && e.key.toLowerCase() === 's') {
        e.preventDefault();
        saveState(true);
        showToast('Đã lưu ghi chú cục bộ');
      } else if (mod && e.key.toLowerCase() === 'b' && document.activeElement !== el.markdownEditor) {
        e.preventDefault();
        document.getElementById('btn-toggle-left').click();
      }
    });
  }

  // Initialize
  bindEvents();
  renderAll();
})();
