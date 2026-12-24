export default {
  roles: ['admin', 'assistant'], adminRole: 'admin', registerRoles: [],
  cms: {
    writers: ['admin', 'assistant'], publishers: ['admin'], topics: ['陳情與服務', '政策建議', '活動邀請', '媒體聯絡', '其他'],
    types: {
      news: { label: '最新消息' },
      policy: { label: '政策主張', fields: [{ name: 'timeline', label: '推動時程', max: 60, hint: '例如：2026–2028' }, { name: 'objectives', label: '目標', type: 'lines', rows: 4, hint: '每行一項' }, { name: 'implementation', label: '推動方式', type: 'lines', rows: 4, hint: '每行一項' }, { name: 'progress', label: '目前進度', type: 'textarea', rows: 3, max: 1000, hint: '附上可查證的提案或會議紀錄連結' }] },
      activity: { label: '活動', registration: true, fields: [{ name: 'date', label: '日期', type: 'date', required: true }, { name: 'time', label: '時間', max: 40, hint: '例如：14:00–16:00' }, { name: 'location', label: '地點', max: 120 }, { name: 'agenda', label: '議程', type: 'lines', rows: 4, hint: '每行一項，例如：14:00 開場' }, { name: 'open', label: '開放線上報名', type: 'check' }, { name: 'capacity', label: '名額', type: 'number', min: 1, hint: '留空代表不限' }] },
    },
    settingsDefault: { name: '委員姓名', tagline: '在後台「網站設定」填寫服務理念', education: [], experience: [], expertise: [], beliefs: [] },
    settings: [{ name: 'name', label: '委員姓名', required: true, max: 40 }, { name: 'tagline', label: '服務理念', max: 80 }, { name: 'portrait', label: '照片', type: 'image' }, { name: 'bio', label: '簡介', type: 'textarea', rows: 6, max: 3000, hint: '學歷和經歷請以本人確認的資料為準' }, { name: 'education', label: '學歷', type: 'lines', rows: 3 }, { name: 'experience', label: '經歷', type: 'lines', rows: 4 }, { name: 'expertise', label: '關注議題', type: 'lines', rows: 3 }, { name: 'beliefs', label: '施政理念', type: 'lines', rows: 4 }, { name: 'address', label: '服務處地址', max: 120 }, { name: 'phone', label: '電話', max: 40 }, { name: 'email', label: '電子郵件', type: 'email' }, { name: 'hours', label: '服務時間', max: 80 }],
  },
};
