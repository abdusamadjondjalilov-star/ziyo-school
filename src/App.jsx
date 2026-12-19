import React, { useState, useEffect, useMemo } from "react";
import { Home, Users, User, CalendarDays, Check, Award, BookOpen, MessageCircle, Bell, Wallet, ShieldCheck, Sun, Moon, LogOut, X, Upload, Download, Send, Lock, Plus, Pencil, Trash2, TrendingUp, Menu, FileText } from "lucide-react";

const ICON_COMPONENTS = { Home: Home, Users: Users, User: User, CalendarDays: CalendarDays, Check: Check, Award: Award, BookOpen: BookOpen, MessageCircle: MessageCircle, Bell: Bell, Wallet: Wallet, ShieldCheck: ShieldCheck, Sun: Sun, Moon: Moon, LogOut: LogOut, X: X, Upload: Upload, Download: Download, Send: Send, Lock: Lock, Plus: Plus, Pencil: Pencil, Trash2: Trash2, TrendingUp: TrendingUp, Menu: Menu, FileText: FileText };
const requireIcon = (name) => ICON_COMPONENTS[name] || Home;

// =========================================================
// INLINE SVG IKONKALAR (tashqi kutubxona shart emas)
// =========================================================
const ICONS = {
  home: "Home", users: "Users", user: "User", calendar: "CalendarDays",
  check: "Check", award: "Award", book: "BookOpen", message: "MessageCircle",
  bell: "Bell", wallet: "Wallet", shield: "ShieldCheck", sun: "Sun", moon: "Moon",
  logout: "LogOut", x: "X", upload: "Upload", download: "Download", send: "Send",
  lock: "Lock", plus: "Plus", edit: "Pencil", trash: "Trash2", trendUp: "TrendingUp",
  menu: "Menu", file: "FileText",
};

function Icon({ name, size = 18, color = "currentColor" }) {
  const IconComponent = ICONS[name] ? requireIcon(ICONS[name]) : requireIcon("Home");
  return <IconComponent size={size} color={color} strokeWidth={2} style={{ flexShrink: 0 }} />;
}

// =========================================================
// TARJIMALAR (UZ / RU / EN)
// =========================================================
const TRANSLATIONS = {
uz: {
brand: "Ziyo School",
brandSub: "Xususiy maktab boshqaruv tizimi",
loginTitle: "Tizimga kirish",
loginDesc: "Ochiq ro‘yxatdan o‘tish yo‘q. Akkauntni vakolatli xodim yaratadi.",
email: "Email",
password: "Parol",
loginBtn: "Kirish",
forgotPwd: "Parolni tiklash",
quickDemo: "Tezkor kirish (parol: 123456)",
logout: "Chiqish",
profile: "Parol berish",
cancel: "Bekor qilish",
save: "Saqlash",
search: "Qidirish...",
nav: {
dashboard: "Bosh sahifa",
users: "O‘quvchilar va xodimlar",
schedule: "Dars jadvali",
attendance: "Davomat",
grades: "Baholar",
homework: "Uy vazifalari",
messages: "Xabarlar",
payments: "To‘lov va kvitansiya",
leaves: "Kelolmaslik arizalari",
announcements: "E’lonlar",
audit: "Amallar tarixi",
rules: "PROJECT_RULES.md",
profile: "Parol berish",
},
roles: {
direktor: "Direktor",
menejer: "Menejer",
administrator: "Administrator",
oqituvchi: "O‘qituvchi",
oquvchi: "O‘quvchi",
otaona: "Ota-ona",
},
stats: {
students: "Jami o‘quvchilar",
classes: "Sinflar soni",
teachers: "O‘qituvchilar",
attendance: "Davomat",
avgScore: "O‘rtacha ball",
rank: "Sinfdagi o‘rni",
revenue: "Oylik tushum",
expense: "Oylik xarajat",
profit: "Sof foyda",
debt: "Qarzdorlik",
},
},
ru: {
brand: "Ziyo School",
brandSub: "Система управления частной школой",
loginTitle: "Вход в систему",
loginDesc: "Открытой регистрации нет. Аккаунт создает уполномоченный сотрудник.",
email: "Эл. почта",
password: "Пароль",
loginBtn: "Войти",
forgotPwd: "Восстановить пароль",
quickDemo: "Быстрый вход (пароль: 123456)",
logout: "Выйти",
profile: "Выдача паролей",
cancel: "Отмена",
save: "Сохранить",
search: "Поиск...",
nav: {
dashboard: "Главная",
users: "Ученики и сотрудники",
schedule: "Расписание",
attendance: "Посещаемость",
grades: "Оценки",
homework: "Домашние задания",
messages: "Сообщения",
payments: "Оплата и квитанции",
leaves: "Заявки на пропуск",
announcements: "Объявления",
audit: "История действий",
rules: "PROJECT_RULES.md",
profile: "Выдача паролей",
},
roles: {
direktor: "Директор",
menejer: "Менеджер",
administrator: "Администратор",
oqituvchi: "Учитель",
oquvchi: "Ученик",
otaona: "Родитель",
},
stats: {
students: "Всего учеников",
classes: "Классов",
teachers: "Учителей",
attendance: "Посещаемость",
avgScore: "Средний балл",
rank: "Место в классе",
revenue: "Выручка",
expense: "Расходы",
profit: "Чистая прибыль",
debt: "Задолженность",
},
},
en: {
brand: "Ziyo School",
brandSub: "Private School Management System",
loginTitle: "Sign In",
loginDesc: "No public registration. Accounts are created by authorized staff.",
email: "Email",
password: "Password",
loginBtn: "Sign In",
forgotPwd: "Reset password",
quickDemo: "Quick login (password: 123456)",
logout: "Logout",
profile: "Assign Passwords",
cancel: "Cancel",
save: "Save",
search: "Search...",
nav: {
dashboard: "Dashboard",
users: "Students & Staff",
schedule: "Schedule",
attendance: "Attendance",
grades: "Grades",
homework: "Homework",
messages: "Messages",
payments: "Payments & Receipts",
leaves: "Absence Requests",
announcements: "Announcements",
audit: "Audit Log",
rules: "PROJECT_RULES.md",
profile: "Assign Passwords",
},
roles: {
direktor: "Director",
menejer: "Manager",
administrator: "Administrator",
oqituvchi: "Teacher",
oquvchi: "Student",
otaona: "Parent",
},
stats: {
students: "Total Students",
classes: "Classes",
teachers: "Teachers",
attendance: "Attendance",
avgScore: "Average Score",
rank: "Class Rank",
revenue: "Monthly Revenue",
expense: "Monthly Expense",
profit: "Net Profit",
debt: "Debt",
},
},
};

// =========================================================
// YORDAMCHI FUNKSIYALAR
// =========================================================
const formatCurrency = (num) => {
return `${Number(num || 0).toLocaleString("ru-RU")} so‘m`;
};

const getTashkentDate = () => {
const now = new Date();
const dd = String(now.getDate()).padStart(2, "0");
const mm = String(now.getMonth() + 1).padStart(2, "0");
const yyyy = now.getFullYear();
return `${dd}.${mm}.${yyyy}`;
};

const getTashkentTime = () => {
try {
return new Intl.DateTimeFormat("ru-RU", {
timeZone: "Asia/Tashkent",
hour: "2-digit",
minute: "2-digit",
second: "2-digit",
}).format(new Date());
} catch {
return new Date().toTimeString().slice(0, 8);
}
};

const downloadCSV = (filename, headers, rows) => {
const escape = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
const csv = [headers.map(escape).join(","), ...rows.map((r) => r.map(escape).join(","))].join("\\n");
const blob = new Blob(["\\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
const url = URL.createObjectURL(blob);
const a = document.createElement("a");
a.href = url;
a.download = filename;
document.body.appendChild(a);
a.click();
document.body.removeChild(a);
URL.revokeObjectURL(url);
};

// =========================================================
// NAMUNAVIY MA'LUMOTLAR (6 ta rol, 3 ta sinf, 30 ta o'quvchi)
// =========================================================
const INITIAL_ACCOUNTS = [
{
id: "u-dir",
name: "Karimov Rustam",
email: "direktor@maktab.uz",
password: "123456",
role: "direktor",
initials: "KR",
status: "active",
},
{
id: "u-men",
name: "Salimova Nilufar",
email: "menejer@maktab.uz",
password: "123456",
role: "menejer",
initials: "SN",
status: "active",
},
{
id: "u-adm",
name: "Toshmatov Bekzod",
email: "admin@maktab.uz",
password: "123456",
role: "administrator",
initials: "TB",
status: "active",
},
{
id: "u-tea",
name: "Yusupova Malika",
email: "oqituvchi@maktab.uz",
password: "123456",
role: "oqituvchi",
subject: "Matematika",
classes: ["5-A", "6-B"],
initials: "YM",
status: "active",
},
{
id: "u-stu",
name: "Rahimov Jasur",
email: "oquvchi@maktab.uz",
password: "123456",
role: "oquvchi",
studentId: 1,
initials: "RJ",
status: "active",
},
{
id: "u-par",
name: "Rahimov Alisher",
email: "otaona@maktab.uz",
password: "123456",
role: "otaona",
childrenIds: [1, 12],
initials: "RA",
status: "active",
},
];

const STUDENT_NAMES = [
"Rahimov Jasur",
"Karimova Madina",
"Aliyev Sardor",
"Tursunova Dilnoza",
"Nazarov Javohir",
"Qodirova Sevara",
"Ismoilov Bobur",
"Abdullayeva Shahzoda",
"Mirzayev Timur",
"Usmonova Laylo",
"Ergashev Diyor",
"Rahimova Munisa",
"Xolmatov Aziz",
"Sobirova Zilola",
"Rustamov Farruh",
"Yuldasheva Gulnoza",
"Mamatov Sherzod",
"Sultonova Nigora",
"Hakimov Oybek",
"Juraeva Kamola",
"Bozorov Sanjar",
"Qosimova Rayhon",
"Mahmudov Ulugbek",
"Raxmatova Dinara",
"Normatov Akmal",
"Orifova Charos",
"Toirov Jamshid",
"Eshmurodova Feruza",
"Sayfullayev Siroj",
"Shukurova Mohira",
];

const PARENT_NAMES = [
"Rahimov Alisher",
"Karimov Bahodir",
"Aliyev Komil",
"Tursunov Ilhom",
"Nazarova Gulchehra",
"Qodirov Anvar",
"Ismoilova Nodira",
"Abdullayev Mansur",
"Mirzayeva Lola",
"Usmonov Shuhrat",
];

const INITIAL_STUDENTS = STUDENT_NAMES.map((name, idx) => {
const cls = idx < 10 ? "5-A" : idx < 20 ? "6-B" : "7-A";
const parent = idx === 11 ? "Rahimov Alisher" : PARENT_NAMES[idx % PARENT_NAMES.length];
return {
id: idx + 1,
name,
className: cls,
parent,
email: idx === 0 ? "oquvchi@maktab.uz" : `o${idx + 1}@maktab.uz`,
phone: `+998 90 ${String(100 + idx * 7).slice(0, 3)} ${String(10 + idx).padStart(2, "0")} ${String(20 + idx).padStart(2, "0")}`,
avg: Number((4.0 + ((idx * 17) % 10) * 0.1).toFixed(1)),
attendance: 90 + (idx % 10),
monthlyFee: 1800000,
debt: idx % 4 === 0 ? 450000 : 0,
status: "active",
};
});

const INITIAL_TEACHERS = [
{ id: "t1", name: "Yusupova Malika", subject: "Matematika", classes: ["5-A", "6-B"], phone: "+998 90 222 11 01", status: "active" },
{ id: "t2", name: "Ahmedov Davron", subject: "Ingliz tili", classes: ["5-A", "6-B", "7-A"], phone: "+998 90 222 11 02", status: "active" },
{ id: "t3", name: "Karimova Dilfuza", subject: "Ona tili", classes: ["5-A", "7-A"], phone: "+998 90 222 11 03", status: "active" },
{ id: "t4", name: "Xolboyev Rustam", subject: "Fizika", classes: ["6-B", "7-A"], phone: "+998 90 222 11 04", status: "active" },
];

const INITIAL_SCHEDULE = [
{ id: "sc-1", className: "5-A", day: "Dushanba", time: "08:30", subject: "Matematika", teacher: "Yusupova Malika", room: "101-xona" },
{ id: "sc-2", className: "5-A", day: "Dushanba", time: "09:25", subject: "Ingliz tili", teacher: "Ahmedov Davron", room: "102-xona" },
{ id: "sc-3", className: "6-B", day: "Seshanba", time: "08:30", subject: "Matematika", teacher: "Yusupova Malika", room: "204-xona" },
{ id: "sc-4", className: "6-B", day: "Seshanba", time: "09:25", subject: "Fizika", teacher: "Xolboyev Rustam", room: "301-xona" },
{ id: "sc-5", className: "7-A", day: "Chorshanba", time: "08:30", subject: "Ona tili", teacher: "Karimova Dilfuza", room: "101-xona" },
];

const INITIAL_PAYMENTS = [
{ id: "KV-1001", studentId: 1, studentName: "Rahimov Jasur", className: "5-A", amount: 1800000, date: "10.12.2026", method: "Plastik", note: "Dekabr oyi to‘lovi" },
{ id: "KV-1002", studentId: 12, studentName: "Rahimova Munisa", className: "6-B", amount: 1800000, date: "11.12.2026", method: "Naqd", note: "Dekabr oyi to‘lovi" },
];

const INITIAL_EXPENSES = [
{ id: "ex-1", category: "Kommunal", title: "Elektr va isitish tizimi", amount: 3200000, date: "05.12.2026" },
{ id: "ex-2", category: "Xo‘jalik", title: "Kantselyariya va tozalik vositalari", amount: 1450000, date: "08.12.2026" },
];

const INITIAL_SALARIES = [
{ id: "sal-1", staffName: "Yusupova Malika", role: "Matematika o‘qituvchisi", month: "Dekabr 2026", amount: 6500000, status: "paid" },
{ id: "sal-2", staffName: "Ahmedov Davron", role: "Ingliz tili o‘qituvchisi", month: "Dekabr 2026", amount: 6200000, status: "pending" },
{ id: "sal-3", staffName: "Toshmatov Bekzod", role: "Administrator", month: "Dekabr 2026", amount: 5200000, status: "pending" },
];

const INITIAL_LEAVES = [
{ id: "lv-1", studentName: "Rahimov Jasur", className: "5-A", parent: "Rahimov Alisher", date: "18.12.2026", reason: "Shifokor ko‘rigi", status: "pending" },
{ id: "lv-2", studentName: "Karimova Madina", className: "5-A", parent: "Karimov Bahodir", date: "15.12.2026", reason: "Oilaviy sabab", status: "approved" },
];

const INITIAL_ANNOUNCEMENTS = [
{ id: "an-1", title: "Qishki ta’til jadvali", body: "Darslar 29-dekabr kuni yakunlanadi. 11-yanvardan yangi chorak boshlanadi.", audience: "Barchaga", author: "Karimov Rustam", date: "15.12.2026" },
{ id: "an-2", title: "Ota-onalar yig‘ilishi", body: "Shanba kuni soat 10:00 da majlislar zalida uchrashuv o‘tkaziladi.", audience: "Ota-onalar", author: "Toshmatov Bekzod", date: "16.12.2026" },
];

const INITIAL_GRADES = [
{ id: "g1", studentId: 1, studentName: "Rahimov Jasur", className: "5-A", subject: "Matematika", score: 5, comment: "Nazorat ishi a’lo bajarildi", date: "17.12.2026", hoursAgo: 6 },
{ id: "g2", studentId: 1, studentName: "Rahimov Jasur", className: "5-A", subject: "Ingliz tili", score: 4, comment: "Og‘zaki nutq yaxshi", date: "16.12.2026", hoursAgo: 28 },
{ id: "g3", studentId: 12, studentName: "Rahimova Munisa", className: "6-B", subject: "Matematika", score: 5, comment: "Faol ishtirok etdi", date: "17.12.2026", hoursAgo: 4 },
{ id: "g4", studentId: 13, studentName: "Ergashev Diyor", className: "6-B", subject: "Matematika", score: 4, comment: "Uy vazifasi to‘liq", date: "12.12.2026", hoursAgo: 96 },
];

const INITIAL_HOMEWORKS = [
{ id: "hw-1", className: "5-A", subject: "Matematika", title: "Kasrlar ustida amallar (№14–№22)", material: "5-sinf darsligi, 48-bet", dueDate: "20.12.2026" },
{ id: "hw-2", className: "6-B", subject: "Matematika", title: "Tenglamalar sistemasi mashqlari", material: "6-sinf qo‘llanma, 32-bet", dueDate: "21.12.2026" },
];

const INITIAL_SUBMISSIONS = [
{ id: "sub-1", homeworkId: "hw-1", studentName: "Rahimov Jasur", className: "5-A", answer: "Barcha misollar yechildi", fileName: "jasur_matematika.pdf", score: 5, feedback: "Barakalla!" },
];

const INITIAL_MESSAGES = [
{ id: "m-1", toRole: "Ota-ona", toName: "Rahimov Alisher (Rahimov Jasur, 5-A)", text: "Jasur darslarda faol qatnashmoqda.", time: "10:15:00", mine: true },
];

// =========================================================
// DIZAYN CSS (Sof CSS: Nafis To'q ko'k, Oltin, Ko'k + Light/Dark + Har qurilmaga moslashuv)
// =========================================================
const STYLES = `
:root {
--bg: #eef2f6;
--surface: #ffffff;
--surface-2: #f8fafc;
--border: #e2e8f0;
--text: #0f172a;
--text-secondary: #475569;
--text-muted: #64748b;
--navy: #0b132b;
--navy-light: #1c2541;
--royal: #2563eb;
--royal-hover: #1d4ed8;
--gold: #d97706;
--gold-light: #fef3c7;
--green: #059669;
--green-light: #d1fae5;
--red: #dc2626;
--red-light: #fee2e2;
--blue-light: #dbeafe;
--shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.06), 0 4px 10px -2px rgba(15, 23, 42, 0.04);
--shadow-lg: 0 20px 40px -10px rgba(15, 23, 42, 0.12);
--radius: 16px;
}

.dark {
--bg: #020617;
--surface: #0f172a;
--surface-2: #1e293b;
--border: #334155;
--text: #f8fafc;
--text-secondary: #cbd5e1;
--text-muted: #94a3b8;
--shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.45);
--shadow-lg: 0 24px 48px -12px rgba(0, 0, 0, 0.65);
--gold-light: rgba(217, 119, 6, 0.18);
--green-light: rgba(5, 150, 105, 0.18);
--red-light: rgba(220, 38, 38, 0.18);
--blue-light: rgba(37, 99, 235, 0.22);
}

* { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
  html, body { width: 100%; overflow-x: hidden; }
  body {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.5;
  }

.app-root { min-height: 100dvh; width: 100%; background: var(--bg); color: var(--text); overflow-x: clip; }

/* Login */
.login-page {
min-height: 100dvh;
width: 100%;
display: flex;
align-items: center;
justify-content: center;
padding: clamp(12px, 4vw, 28px);
background: radial-gradient(circle at top right, #1e3a8a 0%, #0b132b 55%, #020617 100%);
}
.login-page { grid-template-columns: 1fr; justify-items: center; }
.login-card {
width: 100%;
max-width: 470px;
background: var(--surface);
color: var(--text);
border-radius: 24px;
padding: clamp(20px, 5vw, 32px);
box-shadow: 0 28px 70px rgba(0, 0, 0, 0.42);
border: 1px solid rgba(255, 255, 255, 0.12);
}
.brand-row { display: flex; align-items: center; gap: 12px; margin-bottom: 18px; min-width: 0; }
.brand-badge {
width: 44px; height: 44px; border-radius: 14px;
background: linear-gradient(135deg, #f59e0b, #d97706);
color: #fff; display: flex; align-items: center; justify-content: center;
font-weight: 900; font-size: 20px; flex-shrink: 0;
box-shadow: 0 8px 18px rgba(217, 119, 6, 0.35);
}
.demo-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(125px, 1fr)); gap: 8px; margin-top: 12px; }

/* Layout */
.layout { display: flex; min-height: 100dvh; width: 100%; }
.sidebar {
width: 268px;
background: linear-gradient(180deg, var(--navy) 0%, #060b19 100%);
color: #fff;
display: flex;
flex-direction: column;
padding: 20px 14px;
flex-shrink: 0;
border-right: 1px solid rgba(255, 255, 255, 0.08);
position: sticky;
top: 0;
align-self: flex-start;
height: 100dvh;
min-height: 100vh;
overflow-y: auto;
}
.nav-item {
display: flex; align-items: center; gap: 11px;
width: 100%; padding: 11px 13px;
border: none; border-radius: 12px;
background: transparent; color: #cbd5e1;
font-size: 14px; font-weight: 600;
cursor: pointer; text-align: left;
margin-bottom: 5px;
transition: all 0.18s ease;
min-height: 42px;
}
.nav-item:hover { background: rgba(255, 255, 255, 0.08); color: #fff; transform: translateX(2px); }
.nav-item.active {
background: linear-gradient(135deg, var(--royal), #1d4ed8);
color: #fff;
box-shadow: 0 8px 18px rgba(37, 99, 235, 0.38);
}

.main-area { flex: 1; display: flex; flex-direction: column; min-width: 0; width: 100%; }
.topbar {
min-height: 68px;
background: var(--surface);
border-bottom: 1px solid var(--border);
display: flex; align-items: center; justify-content: space-between;
padding: 10px clamp(12px, 3vw, 24px); gap: 12px;
position: sticky; top: 0; z-index: 20;
box-shadow: 0 2px 10px rgba(15, 23, 42, 0.03);
}
.topbar-right { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; justify-content: flex-end; }
.content {
padding: clamp(14px, 3vw, 24px);
max-width: 1320px;
width: 100%;
margin: 0 auto;
}

/* Cards & Grids */
.card {
background: var(--surface);
border: 1px solid var(--border);
border-radius: var(--radius);
padding: clamp(14px, 2.5vw, 20px);
box-shadow: var(--shadow);
margin-bottom: 16px;
transition: border-color 0.2s ease, box-shadow 0.2s ease;
min-width: 0;
}
.card:hover { border-color: rgba(37, 99, 235, 0.22); box-shadow: var(--shadow-lg); }
.card-header {
display: flex; align-items: center; justify-content: space-between;
gap: 10px; margin-bottom: 14px; flex-wrap: wrap;
}
.card-title { font-size: clamp(15px, 1.8vw, 17px); font-weight: 800; display: flex; align-items: center; gap: 8px; min-width: 0; }
.stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(215px, 1fr)); gap: 14px; margin-bottom: 16px; }
.stat-card {
background: var(--surface);
border: 1px solid var(--border);
border-radius: var(--radius);
padding: 16px 18px;
display: flex; align-items: center; justify-content: space-between; gap: 12px;
box-shadow: var(--shadow);
transition: transform 0.18s ease, box-shadow 0.18s ease;
min-width: 0;
}
.stat-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-lg); }
.stat-label { font-size: 12.5px; color: var(--text-muted); font-weight: 700; }
.stat-value { font-size: clamp(18px, 2.2vw, 23px); font-weight: 900; margin: 4px 0; word-break: break-word; }
.stat-sub { font-size: 12px; color: var(--text-secondary); }
.stat-icon { width: 46px; height: 46px; border-radius: 14px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.icon-blue { background: var(--blue-light); color: var(--royal); }
.icon-gold { background: var(--gold-light); color: var(--gold); }
.icon-green { background: var(--green-light); color: var(--green); }
.icon-red { background: var(--red-light); color: var(--red); }

.grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }

/* Buttons & Inputs */
.btn {
display: inline-flex; align-items: center; justify-content: center; gap: 6px;
padding: 9px 14px; border-radius: 11px; border: 1px solid transparent;
font-size: 13.5px; font-weight: 700; cursor: pointer; transition: all 0.16s ease;
min-height: 38px; white-space: nowrap;
}
.btn:active { transform: scale(0.98); }
.btn-sm { padding: 6px 11px; font-size: 12.5px; min-height: 34px; }
.btn-primary { background: linear-gradient(135deg, var(--royal), #1d4ed8); color: #fff; box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25); }
.btn-primary:hover { filter: brightness(1.06); }
.btn-gold { background: linear-gradient(135deg, #f59e0b, var(--gold)); color: #fff; box-shadow: 0 4px 12px rgba(217, 119, 6, 0.25); }
.btn-gold:hover { filter: brightness(1.06); }
.btn-outline { background: var(--surface); border-color: var(--border); color: var(--text); }
.btn-outline:hover { background: var(--surface-2); border-color: var(--royal); }
.btn-danger { background: linear-gradient(135deg, #ef4444, var(--red)); color: #fff; }
.icon-btn {
width: 38px; height: 38px; border-radius: 11px;
border: 1px solid var(--border); background: var(--surface-2);
color: var(--text); display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
flex-shrink: 0; transition: all 0.16s ease;
}
.icon-btn:hover { background: var(--blue-light); border-color: var(--royal); color: var(--royal); }

.form-group { margin-bottom: 12px; }
.form-label { display: block; font-size: 12.5px; font-weight: 700; margin-bottom: 5px; color: var(--text-secondary); }
.form-input, .form-select, .form-textarea {
width: 100%; padding: 10px 12px; border-radius: 11px;
border: 1px solid var(--border); background: var(--surface-2);
color: var(--text); font-size: 13.5px; font-family: inherit;
transition: border-color 0.16s ease, box-shadow 0.16s ease;
min-height: 40px;
}
.form-input:focus, .form-select:focus, .form-textarea:focus {
outline: none; border-color: var(--royal); box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
}
.form-textarea { min-height: 82px; resize: vertical; }

/* Table & List */
.table-wrap { width: 100%; overflow-x: auto; border-radius: 12px; }
table { width: 100%; border-collapse: collapse; font-size: 13.5px; min-width: 560px; }
th, td { padding: 11px 13px; text-align: left; border-bottom: 1px solid var(--border); }
th { font-size: 11.5px; text-transform: uppercase; letter-spacing: 0.04em; color: var(--text-muted); font-weight: 800; background: var(--surface-2); }
tbody tr:hover { background: var(--surface-2); }

.list-item {
display: flex; align-items: center; justify-content: space-between;
gap: 12px; flex-wrap: wrap;
padding: 13px 14px; border-radius: 12px;
border: 1px solid var(--border);
background: var(--surface-2);
margin-bottom: 9px;
transition: border-color 0.16s ease, background 0.16s ease;
}
.list-item:hover { border-color: rgba(37, 99, 235, 0.3); }

.badge {
display: inline-flex; align-items: center; gap: 4px;
padding: 4px 10px; border-radius: 999px;
font-size: 11.5px; font-weight: 700; white-space: nowrap;
}
.badge-blue { background: var(--blue-light); color: var(--royal); }
.badge-gold { background: var(--gold-light); color: var(--gold); }
.badge-green { background: var(--green-light); color: var(--green); }
.badge-red { background: var(--red-light); color: var(--red); }

.notice-box {
display: flex; align-items: center; gap: 10px;
padding: 13px 15px; border-radius: 14px;
background: linear-gradient(90deg, var(--blue-light), rgba(37, 99, 235, 0.06));
color: var(--text);
border: 1px solid rgba(37, 99, 235, 0.25);
font-size: 13px; font-weight: 600;
margin-bottom: 16px;
}

.avatar {
width: 40px; height: 40px; border-radius: 12px;
background: linear-gradient(135deg, var(--royal), var(--gold));
color: #fff; font-weight: 800; font-size: 13.5px;
display: flex; align-items: center; justify-content: center;
flex-shrink: 0;
box-shadow: 0 4px 10px rgba(37, 99, 235, 0.25);
}

/* Modal & Toast */
.modal-backdrop {
position: fixed; inset: 0; background: rgba(2, 6, 23, 0.68);
display: flex; align-items: center; justify-content: center;
padding: 16px; z-index: 50; backdrop-filter: blur(4px);
}
.modal-box {
width: 100%; max-width: 520px;
background: var(--surface); color: var(--text);
border-radius: 18px; border: 1px solid var(--border);
box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
overflow: hidden;
}
.modal-header {
display: flex; align-items: center; justify-content: space-between;
padding: 16px 18px; border-bottom: 1px solid var(--border);
}
.modal-body { padding: 18px; max-height: 72dvh; overflow-y: auto; }
.modal-footer {
display: flex; align-items: center; justify-content: flex-end; gap: 8px; flex-wrap: wrap;
padding: 14px 18px; border-top: 1px solid var(--border);
background: var(--surface-2);
}

.toast {
position: fixed; bottom: 18px; right: 18px; left: auto;
max-width: calc(100vw - 36px);
background: #0b132b; color: #fff;
padding: 12px 16px; border-radius: 14px;
border: 1px solid #f59e0b;
display: flex; align-items: center; gap: 8px;
font-size: 13.5px; font-weight: 700;
box-shadow: 0 14px 34px rgba(0, 0, 0, 0.4);
z-index: 100;
}

.mobile-menu-btn { display: none; }
.sidebar-overlay { display: none; }

@media (max-width: 1024px) {
.grid-3 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (max-width: 860px) {
.sidebar {
position: fixed; top: 0; left: 0; bottom: 0; z-index: 45;
transform: translateX(-100%); transition: transform 0.22s ease;
height: 100dvh;
}
.sidebar.open { transform: translateX(0); }
.sidebar-overlay.open {
display: block; position: fixed; inset: 0;
background: rgba(2, 6, 23, 0.58); z-index: 40; backdrop-filter: blur(2px);
}
.mobile-menu-btn { display: inline-flex; }
.grid-2, .grid-3 { grid-template-columns: 1fr; }
.btn { white-space: normal; }
}

@media (max-width: 520px) {
.topbar { padding: 10px 12px; }
.toast { left: 12px; right: 12px; bottom: 12px; max-width: none; }
}
`;

// =========================================================
// ASOSIY KOMPONENT
// =========================================================
function App() {
const [lang, setLang] = useState("uz");
const [darkMode, setDarkMode] = useState(false);
const [tashkentTime, setTashkentTime] = useState(getTashkentTime());
const [sidebarOpen, setSidebarOpen] = useState(false);
const [toast, setToast] = useState("");
const [storageReady, setStorageReady] = useState(false);

// Auth
const [accounts, setAccounts] = useState(INITIAL_ACCOUNTS);
const [currentUser, setCurrentUser] = useState(null);
const [loginEmail, setLoginEmail] = useState("direktor@maktab.uz");
const [loginPassword, setLoginPassword] = useState("123456");
const [loginError, setLoginError] = useState("");
const [forgotOpen, setForgotOpen] = useState(false);
const [forgotEmail, setForgotEmail] = useState("");

// Navigatsiya
const [activePage, setActivePage] = useState("dashboard");

// Ma'lumotlar
const [students, setStudents] = useState(INITIAL_STUDENTS);
const [teachers] = useState(INITIAL_TEACHERS);
const [classesList, setClassesList] = useState(["5-A", "6-B", "7-A"]);
const [subjectsList, setSubjectsList] = useState(["Matematika", "Ingliz tili", "Ona tili", "Fizika", "Tarix"]);
const [roomsList, setRoomsList] = useState(["101-xona", "102-xona", "204-xona", "301-xona"]);
const [scheduleList, setScheduleList] = useState(INITIAL_SCHEDULE);
const [paymentsList, setPaymentsList] = useState(INITIAL_PAYMENTS);
const [expensesList, setExpensesList] = useState(INITIAL_EXPENSES);
const [salariesList, setSalariesList] = useState(INITIAL_SALARIES);
const [leavesList, setLeavesList] = useState(INITIAL_LEAVES);
const [announcements, setAnnouncements] = useState(INITIAL_ANNOUNCEMENTS);
const [gradesList, setGradesList] = useState(INITIAL_GRADES);
const [homeworksList, setHomeworksList] = useState(INITIAL_HOMEWORKS);
const [submissionsList, setSubmissionsList] = useState(INITIAL_SUBMISSIONS);
const [messagesList, setMessagesList] = useState(INITIAL_MESSAGES);
const [attendanceMap, setAttendanceMap] = useState({ 1: "present", 2: "present", 3: "late" });
const [auditLogs, setAuditLogs] = useState([
{ id: "a1", user: "Karimov Rustam", role: "direktor", action: "Tizim ishga tushirildi (1–8-bosqich)", time: "08:00:00", color: "blue" },
]);

// Qidiruv va filtrlash
const [searchQuery, setSearchQuery] = useState("");
const [classFilter, setClassFilter] = useState("ALL");

// Admin formalar
const [newStudentName, setNewStudentName] = useState("");
const [newStudentClass, setNewStudentClass] = useState("5-A");
const [newStudentParent, setNewStudentParent] = useState("");
const [credentialDrafts, setCredentialDrafts] = useState({});
const [newClassInput, setNewClassInput] = useState("");
const [newSubjectInput, setNewSubjectInput] = useState("");
const [newRoomInput, setNewRoomInput] = useState("");
const [schForm, setSchForm] = useState({ className: "5-A", day: "Dushanba", time: "11:15", subject: "Matematika", teacher: "Yusupova Malika", room: "101-xona" });
const [payForm, setPayForm] = useState({ studentId: 1, amount: 1800000, method: "Naqd", note: "Oylik to‘lov" });
const [receiptModal, setReceiptModal] = useState(null);
const [annForm, setAnnForm] = useState({ title: "", body: "", audience: "Barchaga" });

// Menejer (5-bosqich)
const [expForm, setExpForm] = useState({ category: "Kommunal", title: "", amount: "" });

// O'qituvchi (3-bosqich)
const [selectedTeacherClass, setSelectedTeacherClass] = useState("5-A");
const [gradeForm, setGradeForm] = useState({ studentId: 1, score: 5, comment: "" });
const [directorReqModal, setDirectorReqModal] = useState({ open: false, grade: null, newScore: 5, reason: "" });
const [hwForm, setHwForm] = useState({ className: "5-A", title: "", material: "", dueDate: "25.12.2026" });
const [msgRecipientType, setMsgRecipientType] = useState("Ota-ona");
const [msgRecipientId, setMsgRecipientId] = useState(1);
const [msgText, setMsgText] = useState("");

// O'quvchi (4-bosqich)
const [studentAvatarData, setStudentAvatarData] = useState("");
const [studentSubmitModal, setStudentSubmitModal] = useState({ open: false, homework: null });
const [studentSubAnswer, setStudentSubAnswer] = useState("");
const [studentSubFileName, setStudentSubFileName] = useState("");
const [studentMsgTeacher, setStudentMsgTeacher] = useState("Yusupova Malika");
const [studentMsgText, setStudentMsgText] = useState("");

// Ota-ona (6-bosqich)
const [selectedChildId, setSelectedChildId] = useState(1);
const [parentLeaveDate, setParentLeaveDate] = useState("22.12.2026");
const [parentLeaveReason, setParentLeaveReason] = useState("");
const [parentMsgTeacher, setParentMsgTeacher] = useState("Yusupova Malika");
const [parentMsgText, setParentMsgText] = useState("");

// Direktor (7-bosqich)
const [gradeChangeRequests, setGradeChangeRequests] = useState([
{
id: "greq-1",
gradeId: "g4",
studentName: "Ergashev Diyor",
className: "6-B",
subject: "Matematika",
oldScore: 4,
newScore: 5,
reason: "Olimpiadada g‘olib bo‘lgani uchun qo‘shimcha ball qo‘shildi",
teacher: "Yusupova Malika",
status: "pending",
date: "16.12.2026",
},
]);

// Parol almashtirish
const [oldPwd, setOldPwd] = useState("");
const [newPwd, setNewPwd] = useState("");

const t = TRANSLATIONS[lang];

// Mahalliy saqlash: sahifa yangilanganda asosiy ish ma'lumotlari yo'qolmaydi.
// Bu demo versiyada ma'lumotlar faqat shu brauzer qurilmasida saqlanadi.
useEffect(() => {
  try {
    const raw = window.localStorage.getItem("ziyo-school-state-v1");
    if (raw) {
      const saved = JSON.parse(raw);
      const restoreArray = (key, setter) => {
        if (Array.isArray(saved[key])) setter(saved[key]);
      };
      restoreArray("accounts", setAccounts);
      restoreArray("students", setStudents);
      restoreArray("classesList", setClassesList);
      restoreArray("subjectsList", setSubjectsList);
      restoreArray("roomsList", setRoomsList);
      restoreArray("scheduleList", setScheduleList);
      restoreArray("paymentsList", setPaymentsList);
      restoreArray("expensesList", setExpensesList);
      restoreArray("salariesList", setSalariesList);
      restoreArray("leavesList", setLeavesList);
      restoreArray("announcements", setAnnouncements);
      restoreArray("gradesList", setGradesList);
      restoreArray("homeworksList", setHomeworksList);
      restoreArray("submissionsList", setSubmissionsList);
      restoreArray("messagesList", setMessagesList);
      restoreArray("auditLogs", setAuditLogs);
      restoreArray("gradeChangeRequests", setGradeChangeRequests);
      if (saved.attendanceMap && typeof saved.attendanceMap === "object" && !Array.isArray(saved.attendanceMap)) setAttendanceMap(saved.attendanceMap);
      if (["uz", "ru", "en"].includes(saved.lang)) setLang(saved.lang);
      if (typeof saved.darkMode === "boolean") setDarkMode(saved.darkMode);
    }
  } catch (error) {
    console.warn("Saqlangan Ziyo School ma'lumotlarini o'qishda xatolik:", error);
  } finally {
    setStorageReady(true);
  }
}, []);

useEffect(() => {
  if (!storageReady) return;
  const snapshot = {
    accounts, students, classesList, subjectsList, roomsList, scheduleList,
    paymentsList, expensesList, salariesList, leavesList, announcements,
    gradesList, homeworksList, submissionsList, messagesList, attendanceMap,
    auditLogs, gradeChangeRequests, lang, darkMode,
  };
  try {
    window.localStorage.setItem("ziyo-school-state-v1", JSON.stringify(snapshot));
  } catch (error) {
    console.warn("Ziyo School ma'lumotlarini saqlash imkoni bo'lmadi:", error);
  }
}, [
  storageReady, accounts, students, classesList, subjectsList, roomsList,
  scheduleList, paymentsList, expensesList, salariesList, leavesList,
  announcements, gradesList, homeworksList, submissionsList, messagesList,
  attendanceMap, auditLogs, gradeChangeRequests, lang, darkMode,
]);

useEffect(() => {
const timer = setInterval(() => setTashkentTime(getTashkentTime()), 1000);
return () => clearInterval(timer);
}, []);

const showToastMsg = (msg) => {
setToast(msg);
setTimeout(() => setToast(""), 3200);
};

const addAudit = (user, action, color = "blue") => {
const u = user || currentUser;
if (!u) return;
setAuditLogs((prev) => [
{ id: `a-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, user: u.name, role: u.role, action, time: getTashkentTime(), color },
...prev,
]);
};

const handleLogin = (e) => {
e.preventDefault();
const found = accounts.find((a) => a.email.toLowerCase() === loginEmail.trim().toLowerCase() && a.password === loginPassword);
if (!found) {
setLoginError("Email yoki parol noto‘g‘ri!");
return;
}
if (found.status === "blocked") {
setLoginError("Ushbu akkaunt bloklangan!");
return;
}
setLoginError("");
setCurrentUser(found);
if (found.role === "otaona" && found.childrenIds?.length) {
setSelectedChildId(found.childrenIds[0]);
}
setActivePage("dashboard");
addAudit(found, "Tizimga kirdi", "green");
showToastMsg(`Xush kelibsiz, ${found.name}!`);
};

const quickLogin = (email) => {
const found = accounts.find((a) => a.email === email);
if (!found) return;
if (found.status === "blocked") {
setLoginError("Ushbu akkaunt bloklangan!");
return;
}
setLoginError("");
setLoginEmail(found.email);
setLoginPassword(found.password);
setCurrentUser(found);
if (found.role === "otaona" && found.childrenIds?.length) {
setSelectedChildId(found.childrenIds[0]);
}
setActivePage("dashboard");
addAudit(found, "Tezkor kirish orqali kirdi", "green");
showToastMsg(`${t.roles[found.role]} sifatida kirdingiz`);
};

const handleLogout = () => {
addAudit(currentUser, "Tizimdan chiqdi", "gold");
setCurrentUser(null);
setSidebarOpen(false);
};

const handleChangePassword = (e) => {
e.preventDefault();
if (!currentUser) return;
if (oldPwd !== currentUser.password) {
showToastMsg("Eski parol noto‘g‘ri!");
return;
}
if (newPwd.length < 6) {
showToastMsg("Yangi parol kamida 6 ta belgi bo‘lsin!");
return;
}
setAccounts((prev) => prev.map((a) => (a.id === currentUser.id ? { ...a, password: newPwd } : a)));
setCurrentUser({ ...currentUser, password: newPwd });
setOldPwd("");
setNewPwd("");
addAudit(currentUser, "Parolini almashtirdi", "gold");
showToastMsg("Parol muvaffaqiyatli yangilandi!");
};

const teacherClasses = useMemo(() => {
if (currentUser?.classes && currentUser.classes.length > 0) return currentUser.classes;
return ["5-A", "6-B"];
}, [currentUser]);

const teacherSubject = currentUser?.subject || "Matematika";

// 2-bosqich (Admin) amallari
const handleAddStudent = (e) => {
e.preventDefault();
if (!newStudentName.trim()) return;
const nextId = students.length ? Math.max(...students.map((s) => s.id)) + 1 : 1;
const record = {
id: nextId,
name: newStudentName.trim(),
className: newStudentClass,
parent: newStudentParent.trim() || "Biriktirilmagan",
email: `o${nextId}@maktab.uz`,
phone: "+998 90 000 00 00",
avg: 4.5,
attendance: 100,
monthlyFee: 1800000,
debt: 0,
status: "active",
};
setStudents((prev) => [record, ...prev]);
setNewStudentName("");
setNewStudentParent("");
addAudit(currentUser, `Yangi o‘quvchi qo‘shdi: ${record.name}`, "green");
showToastMsg("O‘quvchi qo‘shildi!");
};

const getStudentAccount = (stu) =>
accounts.find((a) => a.role === "oquvchi" && (a.studentId === stu.id || a.name === stu.name));
const getParentAccount = (stu) =>
accounts.find((a) => a.role === "otaona" && (a.childrenIds || []).includes(stu.id));

const handleAssignCredential = (stu, role) => {
const key = `${role}-${stu.id}`;
const password = String(credentialDrafts[key] || "").trim();
if (password.length < 6) {
showToastMsg("Parol kamida 6 ta belgidan iborat bo‘lsin");
return;
}
const isStudent = role === "oquvchi";
const existing = isStudent ? getStudentAccount(stu) : getParentAccount(stu);
const email = isStudent ? (stu.email || `oquvchi${stu.id}@maktab.uz`) : `otaona${stu.id}@maktab.uz`;
const accountName = isStudent ? stu.name : (stu.parent && stu.parent !== "Biriktirilmagan" ? stu.parent : `Ota-ona (${stu.name})`);
if (existing) {
setAccounts((prev) => prev.map((a) => a.id === existing.id
? { ...a, password, ...(isStudent ? { studentId: stu.id } : { childrenIds: [...new Set([...(a.childrenIds || []), stu.id])] }) }
: a));
addAudit(currentUser, `${accountName} (${isStudent ? "o‘quvchi" : "ota-ona"}) paroli administrator tomonidan belgilandi`, "gold");
showToastMsg(`${isStudent ? "O‘quvchi" : "Ota-ona"} paroli yangilandi`);
} else {
const newAccount = {
id: `${role}-${stu.id}-${Date.now()}`,
name: accountName,
email,
password,
role,
status: "active",
initials: accountName.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase(),
...(isStudent ? { studentId: stu.id } : { childrenIds: [stu.id] }),
};
setAccounts((prev) => [...prev, newAccount]);
addAudit(currentUser, `${accountName} uchun ${isStudent ? "o‘quvchi" : "ota-ona"} akkaunti yaratildi`, "green");
showToastMsg(`${isStudent ? "O‘quvchi" : "Ota-ona"} akkaunti yaratildi`);
}
setCredentialDrafts((prev) => ({ ...prev, [key]: "" }));
};

const handleToggleArchiveStudent = (stu) => {
const nextStatus = stu.status === "archived" ? "active" : "archived";
setStudents((prev) => prev.map((s) => (s.id === stu.id ? { ...s, status: nextStatus } : s)));
addAudit(currentUser, `${stu.name} statusi: ${nextStatus}`, "gold");
showToastMsg(nextStatus === "archived" ? "O‘quvchi arxivlandi" : "O‘quvchi tiklandi");
};

const handleAddClass = (e) => {
e.preventDefault();
const val = newClassInput.trim();
if (!val || classesList.includes(val)) return;
setClassesList((prev) => [...prev, val]);
setNewClassInput("");
addAudit(currentUser, `Yangi sinf qo‘shdi: ${val}`, "blue");
showToastMsg(`${val} sinf qo‘shildi!`);
};

const handleAddSubject = (e) => {
e.preventDefault();
const val = newSubjectInput.trim();
if (!val || subjectsList.includes(val)) return;
setSubjectsList((prev) => [...prev, val]);
setNewSubjectInput("");
addAudit(currentUser, `Yangi fan qo‘shdi: ${val}`, "blue");
showToastMsg(`${val} fani qo‘shildi!`);
};

const handleAddRoom = (e) => {
e.preventDefault();
const val = newRoomInput.trim();
if (!val || roomsList.includes(val)) return;
setRoomsList((prev) => [...prev, val]);
setNewRoomInput("");
addAudit(currentUser, `Yangi xona qo‘shdi: ${val}`, "blue");
showToastMsg(`${val} qo‘shildi!`);
};

const handleAddSchedule = (e) => {
e.preventDefault();
const conflict = scheduleList.find(
(sc) => sc.day === schForm.day && sc.time === schForm.time && (sc.room === schForm.room || sc.teacher === schForm.teacher)
);
if (conflict) {
showToastMsg(`To‘qnashuv! ${conflict.day} ${conflict.time} da ${conflict.room} yoki ${conflict.teacher} band.`);
return;
}
const newItem = { id: `sc-${Date.now()}`, ...schForm };
setScheduleList((prev) => [...prev, newItem]);
addAudit(currentUser, `Dars jadvali qo‘shdi: ${schForm.className} ${schForm.subject}`, "blue");
showToastMsg("Dars jadvalga qo‘shildi!");
};

const handleDeleteSchedule = (id) => {
setScheduleList((prev) => prev.filter((item) => item.id !== id));
addAudit(currentUser, `Dars jadvalidan yozuv o‘chirdi (${id})`, "gold");
showToastMsg("Jadval yozuvi o‘chirildi");
};

const handleAddPayment = (e) => {
e.preventDefault();
const stu = students.find((s) => String(s.id) === String(payForm.studentId));
if (!stu) return;
const kv = {
id: `KV-${1000 + paymentsList.length + 1}`,
studentId: stu.id,
studentName: stu.name,
className: stu.className,
amount: Number(payForm.amount),
date: getTashkentDate(),
method: payForm.method,
note: payForm.note,
};
setPaymentsList((prev) => [kv, ...prev]);
setReceiptModal(kv);
addAudit(currentUser, `To‘lov qabul qildi: ${stu.name} (${formatCurrency(kv.amount)})`, "green");
showToastMsg("To‘lov qabul qilindi va kvitansiya tayyor!");
};

const handleAddAnnouncement = (e) => {
e.preventDefault();
if (!annForm.title.trim()) return;
setAnnouncements((prev) => [
{ id: `an-${Date.now()}`, title: annForm.title, body: annForm.body, audience: annForm.audience, author: currentUser.name, date: getTashkentDate() },
...prev,
]);
setAnnForm({ title: "", body: "", audience: "Barchaga" });
addAudit(currentUser, `E’lon yubordi: ${annForm.title}`, "blue");
showToastMsg("E’lon yuborildi!");
};
  const handleDeleteAnnouncement = (id) => {
  if (!window.confirm("E’lonni o‘chirishni tasdiqlaysizmi?")) return;

  setAnnouncements((prev) =>
    prev.filter((item) => item.id !== id)
  );

  addAudit(currentUser, "E’lon o‘chirildi", "red");
  showToastMsg("E’lon muvaffaqiyatli o‘chirildi!");
};

// 5-bosqich (Menejer) amallari
const handleAddExpense = (e) => {
e.preventDefault();
if (!expForm.title.trim() || !Number(expForm.amount)) return;
const item = {
id: `ex-${Date.now()}`,
category: expForm.category,
title: expForm.title.trim(),
amount: Number(expForm.amount),
date: getTashkentDate(),
};
setExpensesList((prev) => [item, ...prev]);
setExpForm({ category: "Kommunal", title: "", amount: "" });
addAudit(currentUser, `Xarajat qo‘shdi: ${item.title} (${formatCurrency(item.amount)})`, "red");
showToastMsg("Xarajat qo‘shildi!");
};

const handlePaySalary = (sal) => {
setSalariesList((prev) => prev.map((s) => (s.id === sal.id ? { ...s, status: "paid" } : s)));
addAudit(currentUser, `Maosh to‘landi: ${sal.staffName} (${formatCurrency(sal.amount)})`, "green");
showToastMsg(`${sal.staffName} maoshi to‘landi!`);
};

const handleRemindDebt = (stu) => {
addAudit(currentUser, `Qarzdorlik eslatmasi: ${stu.name} (${stu.parent})`, "gold");
showToastMsg(`${stu.parent}ga ${formatCurrency(stu.debt)} qarzdorlik eslatmasi yuborildi!`);
};

// 3-bosqich (O'qituvchi) amallari
const handleSetAttendance = (stu, status) => {
setAttendanceMap((prev) => ({ ...prev, [stu.id]: status }));
if (status === "absent") {
addAudit(currentUser, `Sababsiz kelmagan: ${stu.name} — ota-onasi (${stu.parent})ga xabar yuborildi`, "red");
showToastMsg(`${stu.name} sababsiz belgilandi. Ota-onasiga xabar yuborildi!`);
} else {
showToastMsg(`${stu.name} davomati yangilandi`);
}
};

const handleAddGrade = (e) => {
e.preventDefault();
const stu = students.find((s) => String(s.id) === String(gradeForm.studentId));
if (!stu) return;
const rec = {
id: `g-${Date.now()}`,
studentId: stu.id,
studentName: stu.name,
className: stu.className,
subject: teacherSubject,
score: Number(gradeForm.score),
comment: gradeForm.comment.trim() || "Darsdagi javob uchun",
date: getTashkentDate(),
hoursAgo: 1,
};
setGradesList((prev) => [rec, ...prev]);
setGradeForm({ ...gradeForm, comment: "" });
addAudit(currentUser, `Baho qo‘ydi: ${stu.name} — ${rec.score}/5`, "green");
showToastMsg("Baho qo‘yildi!");
};

const handleQuickEditGrade = (g, nextScore) => {
setGradesList((prev) => prev.map((item) => (item.id === g.id ? { ...item, score: nextScore } : item)));
addAudit(currentUser, `48 soat ichida bahoni o‘zgartirdi: ${g.studentName} -> ${nextScore}/5`, "gold");
showToastMsg("Baho 48 soat ichida yangilandi!");
};

const handleSubmitDirectorGradeRequest = (e) => {
e.preventDefault();
if (!directorReqModal.grade || !directorReqModal.reason.trim()) return;
const newReq = {
id: `greq-${Date.now()}`,
gradeId: directorReqModal.grade.id,
studentName: directorReqModal.grade.studentName,
className: directorReqModal.grade.className,
subject: directorReqModal.grade.subject,
oldScore: directorReqModal.grade.score,
newScore: Number(directorReqModal.newScore),
reason: directorReqModal.reason.trim(),
teacher: currentUser.name,
status: "pending",
date: getTashkentDate(),
};
setGradeChangeRequests((prev) => [newReq, ...prev]);
addAudit(
currentUser,
`Direktorga 48s+ baho o‘zgartirish so‘rovi: ${directorReqModal.grade.studentName} (${directorReqModal.grade.score}→${directorReqModal.newScore}), sabab: ${directorReqModal.reason}`,
"gold"
);
setDirectorReqModal({ open: false, grade: null, newScore: 5, reason: "" });
showToastMsg("So‘rov direktorga yuborildi!");
};

// 7-bosqich (Direktor) amallari
const handleApproveGradeRequest = (req) => {
setGradeChangeRequests((prev) => prev.map((r) => (r.id === req.id ? { ...r, status: "approved" } : r)));
setGradesList((prev) => prev.map((g) => (g.id === req.gradeId ? { ...g, score: req.newScore } : g)));
addAudit(currentUser, `48s+ baho so‘rovini tasdiqladi: ${req.studentName} (${req.oldScore}→${req.newScore})`, "green");
showToastMsg(`${req.studentName} bahosi ${req.newScore}/5 ga yangilandi!`);
};

const handleRejectGradeRequest = (req) => {
setGradeChangeRequests((prev) => prev.map((r) => (r.id === req.id ? { ...r, status: "rejected" } : r)));
addAudit(currentUser, `48s+ baho so‘rovini rad etdi: ${req.studentName}`, "red");
showToastMsg("So‘rov rad etildi!");
};

const handleToggleAccountStatus = (acc) => {
if (acc.role === "direktor") return;
const nextStatus = acc.status === "blocked" ? "active" : "blocked";
setAccounts((prev) => prev.map((a) => (a.id === acc.id ? { ...a, status: nextStatus } : a)));
addAudit(currentUser, `${acc.name} (${acc.role}) akkaunti: ${nextStatus}`, nextStatus === "blocked" ? "red" : "green");
showToastMsg(nextStatus === "blocked" ? "Akkaunt bloklandi!" : "Akkaunt faollashtirildi!");
};

const handleAddHomework = (e) => {
e.preventDefault();
if (!hwForm.title.trim()) return;
setHomeworksList((prev) => [{ id: `hw-${Date.now()}`, subject: teacherSubject, ...hwForm }, ...prev]);
setHwForm({ ...hwForm, title: "", material: "" });
addAudit(currentUser, `Uy vazifasi yukladi: ${hwForm.title}`, "blue");
showToastMsg("Uy vazifasi va material joylandi!");
};

const handleSendTeacherMessage = (e) => {
e.preventDefault();
if (!msgText.trim()) return;
const stu = students.find((s) => String(s.id) === String(msgRecipientId)) || students[0];
const targetName = msgRecipientType === "Ota-ona" ? `${stu.parent} (${stu.name}, ${stu.className})` : `${stu.name} (${stu.className})`;
setMessagesList((prev) => [{ id: `m-${Date.now()}`, toRole: msgRecipientType, toName: targetName, text: msgText.trim(), time: tashkentTime, mine: true }, ...prev]);
setMsgText("");
addAudit(currentUser, `${msgRecipientType}ga xabar yubordi`, "blue");
showToastMsg("Xabar yuborildi!");
};

// 4-bosqich (O'quvchi) amallari
const getStudentProfileContext = () => {
const activeStudents = students.filter((s) => s.status !== "archived");
const me =
activeStudents.find((s) => s.email === currentUser?.email || s.name === currentUser?.name) ||
activeStudents[0];
const classmates = activeStudents.filter((s) => s.className === me?.className);
const sorted = [...classmates].sort((a, b) => Number(b.avg || 0) - Number(a.avg || 0));
const idx = sorted.findIndex((s) => s.id === me?.id);
const myRank = idx >= 0 ? idx + 1 : 1;
const myGrades = gradesList.filter((g) => g.studentId === me?.id || g.studentName === me?.name);
const computedAvg = myGrades.length > 0 ? (myGrades.reduce((a, b) => a + Number(b.score), 0) / myGrades.length).toFixed(1) : Number(me?.avg || 4.8).toFixed(1);
return { me, totalInClass: classmates.length, myRank, myGrades, computedAvg };
};

const openStudentSubmit = (hw) => {
const { me } = getStudentProfileContext();
const existing = submissionsList.find((s) => s.homeworkId === hw.id && s.studentName === me?.name);
setStudentSubAnswer(existing?.answer || "");
setStudentSubFileName(existing?.fileName || "");
setStudentSubmitModal({ open: true, homework: hw });
};

const handleStudentSubmitHomework = (e) => {
e.preventDefault();
const hw = studentSubmitModal.homework;
if (!hw) return;
const { me } = getStudentProfileContext();
setSubmissionsList((prev) => [
{
id: `sub-${Date.now()}`,
homeworkId: hw.id,
studentName: me?.name || currentUser.name,
className: me?.className || "5-A",
answer: studentSubAnswer.trim() || "Fayl biriktirildi",
fileName: studentSubFileName || "vazifa.pdf",
score: null,
feedback: "",
},
...prev.filter((s) => !(s.homeworkId === hw.id && s.studentName === (me?.name || currentUser.name))),
]);
setStudentSubmitModal({ open: false, homework: null });
addAudit(currentUser, `Vazifa topshirdi: ${hw.title}`, "green");
showToastMsg("Vazifa muvaffaqiyatli topshirildi!");
};

const handleStudentSendMessage = (e) => {
e.preventDefault();
if (!studentMsgText.trim()) return;
const { me } = getStudentProfileContext();
setMessagesList((prev) => [
{ id: `m-${Date.now()}`, toRole: "O‘qituvchi", toName: `${studentMsgTeacher} (${me?.name}, ${me?.className})`, text: studentMsgText.trim(), time: tashkentTime, mine: true },
...prev,
]);
setStudentMsgText("");
addAudit(currentUser, `O‘qituvchiga (${studentMsgTeacher}) yozdi`, "blue");
showToastMsg("Xabar yuborildi!");
};

const handleStudentAvatarChange = (e) => {
const file = e.target.files?.[0];
if (!file) return;
const reader = new FileReader();
reader.onload = (ev) => {
setStudentAvatarData(String(ev.target?.result || ""));
addAudit(currentUser, "Profil rasmini yangiladi", "blue");
showToastMsg("Profil rasmi yangilandi!");
};
reader.readAsDataURL(file);
};

// 6-bosqich (Ota-ona) amallari
const handleParentSubmitLeave = (e) => {
e.preventDefault();
if (!parentLeaveReason.trim()) return;
const childIds = currentUser?.childrenIds || [1, 12];
const activeChild = students.find((s) => s.id === selectedChildId) || students.find((s) => childIds.includes(s.id)) || students[0];
const newLeave = {
id: `lv-${Date.now()}`,
studentName: activeChild.name,
className: activeChild.className,
parent: currentUser.name,
date: parentLeaveDate,
reason: parentLeaveReason.trim(),
status: "pending",
};
setLeavesList((prev) => [newLeave, ...prev]);
setParentLeaveReason("");
addAudit(currentUser, `Kelolmaslik arizasi yubordi: ${activeChild.name} (${parentLeaveDate})`, "gold");
showToastMsg("Ariza administratorga yuborildi!");
};

const handleParentSendMessage = (e) => {
e.preventDefault();
if (!parentMsgText.trim()) return;
const activeChild = students.find((s) => s.id === selectedChildId) || students[0];
setMessagesList((prev) => [
{
id: `m-${Date.now()}`,
toRole: "O‘qituvchi",
toName: `${parentMsgTeacher} (${activeChild.name}, ${activeChild.className})`,
text: parentMsgText.trim(),
time: tashkentTime,
mine: true,
},
...prev,
]);
setParentMsgText("");
addAudit(currentUser, `O‘qituvchiga (${parentMsgTeacher}) xabar yubordi`, "blue");
showToastMsg("Xabar o‘qituvchiga yuborildi!");
};

// Menyu ro'yxati rolga qarab (Profil va parol faqat Administrator menyusida)
const menuItems = useMemo(() => {
if (!currentUser) return [];
const role = currentUser.role;
const common = [{ id: "dashboard", icon: "home", label: t.nav.dashboard }];
if (role === "direktor") {
return [
...common,
{ id: "users", icon: "users", label: t.nav.users },
{ id: "payments", icon: "wallet", label: t.nav.payments },
{ id: "schedule", icon: "calendar", label: t.nav.schedule },
{ id: "announcements", icon: "bell", label: t.nav.announcements },
{ id: "audit", icon: "shield", label: t.nav.audit },
{ id: "rules", icon: "file", label: t.nav.rules },
];
}
if (role === "menejer") {
return [
...common,
{ id: "users", icon: "users", label: t.nav.users },
{ id: "payments", icon: "wallet", label: t.nav.payments },
{ id: "announcements", icon: "bell", label: t.nav.announcements },
];
}
if (role === "administrator") {
return [
...common,
{ id: "users", icon: "users", label: t.nav.users },
{ id: "schedule", icon: "calendar", label: t.nav.schedule },
{ id: "payments", icon: "wallet", label: t.nav.payments },
{ id: "leaves", icon: "file", label: t.nav.leaves },
{ id: "announcements", icon: "bell", label: t.nav.announcements },
{ id: "profile", icon: "lock", label: t.nav.profile },
];
}
if (role === "oqituvchi") {
return [
...common,
{ id: "schedule", icon: "calendar", label: t.nav.schedule },
{ id: "attendance", icon: "check", label: t.nav.attendance },
{ id: "grades", icon: "award", label: t.nav.grades },
{ id: "homework", icon: "book", label: t.nav.homework },
{ id: "messages", icon: "message", label: t.nav.messages },
];
}
if (role === "oquvchi") {
return [
...common,
{ id: "schedule", icon: "calendar", label: t.nav.schedule },
{ id: "grades", icon: "award", label: t.nav.grades },
{ id: "homework", icon: "book", label: t.nav.homework },
{ id: "announcements", icon: "bell", label: t.nav.announcements },
];
}
return [
...common,
{ id: "schedule", icon: "calendar", label: t.nav.schedule },
{ id: "grades", icon: "award", label: t.nav.grades },
{ id: "payments", icon: "wallet", label: t.nav.payments },
{ id: "leaves", icon: "file", label: t.nav.leaves },
{ id: "messages", icon: "message", label: t.nav.messages },
{ id: "announcements", icon: "bell", label: t.nav.announcements },
];
}, [currentUser, t]);

// =========================================================
// BO'LIM RENDER FUNKSIYALARI
// =========================================================
const renderUsersPage = () => {
const filtered = students.filter((s) => {
const okClass = classFilter === "ALL" || s.className === classFilter;
const okSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.parent.toLowerCase().includes(searchQuery.toLowerCase());
return okClass && okSearch;
});
const isAdmin = currentUser.role === "administrator";
const hideFinance = isAdmin || currentUser.role === "oqituvchi";

return (
  <>
    {isAdmin && (
      <div className="card">
        <div className="card-header">
          <div className="card-title"><Icon name="plus" /> Yangi o‘quvchi qo‘shish</div>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => downloadCSV("oquvchilar_namuna.csv", ["F.I.Sh", "Sinf", "Ota-ona"], [["Namuna O‘quvchi", "5-A", "Namuna Ota-ona"]])}
          >
            <Icon name="download" size={14} /> CSV namuna
          </button>
        </div>
        <form onSubmit={handleAddStudent}>
          <div className="grid-3">
            <input className="form-input" placeholder="F.I.Sh" value={newStudentName} onChange={(e) => setNewStudentName(e.target.value)} required />
            <select className="form-select" value={newStudentClass} onChange={(e) => setNewStudentClass(e.target.value)}>
              {classesList.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <input className="form-input" placeholder="Ota-onasi" value={newStudentParent} onChange={(e) => setNewStudentParent(e.target.value)} />
          </div>
          <div style={{ marginTop: 10 }}>
            <button type="submit" className="btn btn-primary btn-sm"><Icon name="plus" size={14} /> Qo‘shish</button>
          </div>
        </form>
      </div>
    )}

    <div className="card">
      <div className="card-header">
        <div className="card-title"><Icon name="users" /> O‘quvchilar ({filtered.length})</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <input className="form-input" style={{ width: 180 }} placeholder={t.search} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          <select className="form-select" style={{ width: 110 }} value={classFilter} onChange={(e) => setClassFilter(e.target.value)}>
            <option value="ALL">Barchasi</option>
            {classesList.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>F.I.Sh</th>
              <th>Sinf</th>
              <th>Ota-ona</th>
              <th>O‘rtacha</th>
              {!hideFinance && <th>Qarz</th>}
              <th>Holat</th>
              {isAdmin && <th>Amal</th>}
            </tr>
          </thead>
          <tbody>
            {filtered.map((stu) => (
              <tr key={stu.id}>
                <td><b>{stu.name}</b></td>
                <td><span className="badge badge-blue">{stu.className}</span></td>
                <td>{stu.parent}</td>
                <td><span className="badge badge-green">{stu.avg} / 5</span></td>
                {!hideFinance && (
                  <td>
                    {stu.debt > 0 ? <span className="badge badge-red">{formatCurrency(stu.debt)}</span> : <span className="badge badge-green">0 so‘m</span>}
                  </td>
                )}
                <td>
                  <span className={`badge ${stu.status === "archived" ? "badge-gold" : "badge-green"}`}>
                    {stu.status === "archived" ? "Arxiv" : "Faol"}
                  </span>
                </td>
                {isAdmin && (
                  <td>
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => handleToggleArchiveStudent(stu)}>
                      {stu.status === "archived" ? "Tiklash" : "Arxivlash"}
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </>
);


};

const renderSchedulePage = () => {
  const isAdmin = currentUser.role === "administrator";
  return (
    <>
      {isAdmin && (
        <div className="card" style={{ marginBottom: 14 }}>
          <div className="card-header">
            <div className="card-title"><Icon name="plus" /> Sinf, fan va xona boshqaruvi</div>
          </div>
          <div className="grid-3">
            <form onSubmit={handleAddClass} style={{ display: "flex", gap: 6 }}>
              <input className="form-input" placeholder="Yangi sinf (masalan: 8-A)" value={newClassInput} onChange={(e) => setNewClassInput(e.target.value)} />
              <button className="btn btn-primary btn-sm" type="submit">Sinf qo‘shish</button>
            </form>
            <form onSubmit={handleAddSubject} style={{ display: "flex", gap: 6 }}>
              <input className="form-input" placeholder="Yangi fan" value={newSubjectInput} onChange={(e) => setNewSubjectInput(e.target.value)} />
              <button className="btn btn-primary btn-sm" type="submit">Fan qo‘shish</button>
            </form>
            <form onSubmit={handleAddRoom} style={{ display: "flex", gap: 6 }}>
              <input className="form-input" placeholder="Yangi xona" value={newRoomInput} onChange={(e) => setNewRoomInput(e.target.value)} />
              <button className="btn btn-primary btn-sm" type="submit">Xona qo‘shish</button>
            </form>
          </div>
          <form onSubmit={handleAddSchedule} style={{ marginTop: 16 }}>
            <div className="grid-3">
              <select className="form-select" value={schForm.className} onChange={(e) => setSchForm({ ...schForm, className: e.target.value })}>
                {classesList.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <select className="form-select" value={schForm.day} onChange={(e) => setSchForm({ ...schForm, day: e.target.value })}>
                {["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma"].map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
              <input className="form-input" placeholder="Vaqt (masalan: 11:15)" value={schForm.time} onChange={(e) => setSchForm({ ...schForm, time: e.target.value })} required />
            </div>
            <div className="grid-3" style={{ marginTop: 10 }}>
              <select className="form-select" value={schForm.subject} onChange={(e) => setSchForm({ ...schForm, subject: e.target.value })}>
                {subjectsList.map((subject) => <option key={subject} value={subject}>{subject}</option>)}
              </select>
              <select className="form-select" value={schForm.teacher} onChange={(e) => setSchForm({ ...schForm, teacher: e.target.value })}>
                {teachers.map((teacher) => <option key={teacher.id} value={teacher.name}>{teacher.name}</option>)}
              </select>
              <select className="form-select" value={schForm.room} onChange={(e) => setSchForm({ ...schForm, room: e.target.value })}>
                {roomsList.map((room) => <option key={room} value={room}>{room}</option>)}
              </select>
            </div>
            <button type="submit" className="btn btn-primary btn-sm" style={{ marginTop: 10 }}><Icon name="plus" size={14} /> Jadvalga qo‘shish</button>
          </form>
        </div>
      )}
      <div className="card">
        <div className="card-header"><div className="card-title"><Icon name="calendar" /> Dars jadvali ({scheduleList.length})</div></div>
        {scheduleList.map((row) => (
          <div className="list-item" key={row.id}>
            <div><b>{row.className} — {row.subject}</b><div style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>{row.day} • {row.time} • {row.room}</div></div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span className="badge badge-gold">{row.teacher}</span>
              {isAdmin && <button type="button" className="icon-btn" onClick={() => handleDeleteSchedule(row.id)}><Icon name="trash" size={15} color="var(--red)" /></button>}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

const renderPaymentsPage = () => {
const isManager = currentUser.role === "menejer" || currentUser.role === "direktor";
const totalRevenue = paymentsList.reduce((acc, p) => acc + Number(p.amount || 0), 0) + 50400000;
const totalExpense = expensesList.reduce((acc, ex) => acc + Number(ex.amount || 0), 0);
const totalPaidSalary = salariesList.filter((s) => s.status === "paid").reduce((acc, s) => acc + Number(s.amount || 0), 0);
const totalDebt = students.reduce((acc, s) => acc + Number(s.debt || 0), 0);
const netProfit = totalRevenue - totalExpense - totalPaidSalary;

return (
  <>
    {isManager && (
      <div className="stats-grid">
        <div className="stat-card">
          <div><div className="stat-label">{t.stats.revenue}</div><div className="stat-value">{formatCurrency(totalRevenue)}</div></div>
          <div className="stat-icon icon-green"><Icon name="trendUp" size={22} /></div>
        </div>
        <div className="stat-card">
          <div><div className="stat-label">{t.stats.expense}</div><div className="stat-value">{formatCurrency(totalExpense + totalPaidSalary)}</div></div>
          <div className="stat-icon icon-red"><Icon name="wallet" size={22} /></div>
        </div>
        <div className="stat-card">
          <div><div className="stat-label">{t.stats.profit}</div><div className="stat-value">{formatCurrency(netProfit)}</div></div>
          <div className="stat-icon icon-blue"><Icon name="award" size={22} /></div>
        </div>
        <div className="stat-card">
          <div><div className="stat-label">{t.stats.debt}</div><div className="stat-value">{formatCurrency(totalDebt)}</div></div>
          <div className="stat-icon icon-gold"><Icon name="bell" size={22} /></div>
        </div>
      </div>
    )}

    <div className="card">
      <div className="card-header">
        <div className="card-title"><Icon name="wallet" /> To‘lov qabul qilish va kvitansiya</div>
        {isManager && (
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => downloadCSV("moliya_hisobot.csv", ["Kvitansiya", "O‘quvchi", "Sinf", "Summa", "Sana", "Usul"], paymentsList.map((p) => [p.id, p.studentName, p.className, p.amount, p.date, p.method]))}
          >
            <Icon name="download" size={14} /> CSV hisobot
          </button>
        )}
      </div>
      <form onSubmit={handleAddPayment}>
        <div className="grid-3">
          <select className="form-select" value={payForm.studentId} onChange={(e) => setPayForm({ ...payForm, studentId: e.target.value })}>
            {students.map((s) => <option key={s.id} value={s.id}>{s.name} ({s.className})</option>)}
          </select>
          <input type="number" className="form-input" value={payForm.amount} onChange={(e) => setPayForm({ ...payForm, amount: e.target.value })} />
          <select className="form-select" value={payForm.method} onChange={(e) => setPayForm({ ...payForm, method: e.target.value })}>
            <option value="Naqd">Naqd</option>
            <option value="Plastik">Plastik</option>
            <option value="O‘tkazma">O‘tkazma</option>
          </select>
        </div>
        <div style={{ marginTop: 10 }}>
          <button type="submit" className="btn btn-gold btn-sm"><Icon name="check" size={14} /> To‘lovni qabul qilish</button>
        </div>
      </form>
    </div>

    <div className="card">
      <div className="card-header"><div className="card-title">Kvitansiyalar ({paymentsList.length})</div></div>
      {paymentsList.map((p) => (
        <div className="list-item" key={p.id}>
          <div>
            <b>{p.id} — {p.studentName} ({p.className})</b>
            <div style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>{p.date} • {p.method}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span className="badge badge-green">{formatCurrency(p.amount)}</span>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setReceiptModal(p)}>Kvitansiya</button>
          </div>
        </div>
      ))}
    </div>

    {isManager && (
      <>
        <div className="card">
          <div className="card-header"><div className="card-title"><Icon name="plus" /> Xarajat qo‘shish</div></div>
          <form onSubmit={handleAddExpense}>
            <div className="grid-3">
              <select className="form-select" value={expForm.category} onChange={(e) => setExpForm({ ...expForm, category: e.target.value })}>
                <option value="Kommunal">Kommunal</option>
                <option value="Xo‘jalik">Xo‘jalik</option>
                <option value="Oshxona">Oshxona</option>
                <option value="Reklama">Reklama</option>
                <option value="Boshqa">Boshqa</option>
              </select>
              <input className="form-input" placeholder="Xarajat nomi" value={expForm.title} onChange={(e) => setExpForm({ ...expForm, title: e.target.value })} required />
              <input type="number" className="form-input" placeholder="Summa (so‘m)" value={expForm.amount} onChange={(e) => setExpForm({ ...expForm, amount: e.target.value })} required />
            </div>
            <div style={{ marginTop: 10 }}>
              <button type="submit" className="btn btn-danger btn-sm"><Icon name="plus" size={14} /> Xarajatni saqlash</button>
            </div>
          </form>
          <div style={{ marginTop: 14 }}>
            {expensesList.map((ex) => (
              <div className="list-item" key={ex.id}>
                <div>
                  <b>{ex.title}</b>
                  <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{ex.category} • {ex.date}</div>
                </div>
                <span className="badge badge-red">- {formatCurrency(ex.amount)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header"><div className="card-title"><Icon name="users" /> Xodimlar maoshi ({salariesList.length})</div></div>
          {salariesList.map((sal) => (
            <div className="list-item" key={sal.id}>
              <div>
                <b>{sal.staffName}</b>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{sal.role} • {sal.month}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span className="badge badge-blue">{formatCurrency(sal.amount)}</span>
                {sal.status === "paid" ? (
                  <span className="badge badge-green">To‘langan</span>
                ) : (
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => handlePaySalary(sal)}>To‘lash</button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="card-header"><div className="card-title"><Icon name="bell" /> Qarzdor o‘quvchilar nazorati</div></div>
          {students.filter((s) => s.debt > 0).map((s) => (
            <div className="list-item" key={s.id}>
              <div>
                <b>{s.name} ({s.className})</b>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Ota-ona: {s.parent} • Tel: {s.phone}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span className="badge badge-red">{formatCurrency(s.debt)}</span>
                <button type="button" className="btn btn-gold btn-sm" onClick={() => handleRemindDebt(s)}>Eslatma</button>
              </div>
            </div>
          ))}
        </div>
      </>
    )}
  </>
);


};

const renderLeavesPage = () => (
  <div className="card">
    <div className="card-header"><div className="card-title"><Icon name="file" /> Darsga kelolmaslik arizalari</div></div>
    {leavesList.map((lv) => (
      <div className="list-item" key={lv.id}>
        <div>
          <b>{lv.studentName} ({lv.className})</b>
          <div style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>Sana: {lv.date} • Sabab: {lv.reason}</div>
        </div>
        <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
          <span className={`badge ${lv.status === "approved" ? "badge-green" : lv.status === "rejected" ? "badge-red" : "badge-gold"}`}>{lv.status === "approved" ? "Tasdiqlangan" : lv.status === "rejected" ? "Rad etilgan" : "Kutilmoqda"}</span>
          {lv.status === "pending" && <>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setLeavesList((p) => p.map((x) => x.id === lv.id ? { ...x, status: "approved" } : x))}>Tasdiqlash</button>
            <button type="button" className="btn btn-danger btn-sm" onClick={() => setLeavesList((p) => p.map((x) => x.id === lv.id ? { ...x, status: "rejected" } : x))}>Rad etish</button>
          </>}
        </div>
      </div>
    ))}
    {leavesList.length === 0 && <div className="empty-state">Hozircha arizalar mavjud emas.</div>}
  </div>
);

const renderAnnouncementsPage = () => (
  <>
    {(currentUser.role === "administrator" || currentUser.role === "direktor" || currentUser.role === "menejer") && (
      <div className="card" style={{ marginBottom: 14 }}>
        <div className="card-header"><div className="card-title"><Icon name="bell" /> Yangi e’lon yuborish</div></div>
        <form onSubmit={handleAddAnnouncement}>
          <div className="grid-2">
            <input className="form-input" placeholder="Sarlavha" value={annForm.title} onChange={(e) => setAnnForm({ ...annForm, title: e.target.value })} required />
            <input className="form-input" placeholder="Kimlarga (masalan: Barchaga)" value={annForm.audience} onChange={(e) => setAnnForm({ ...annForm, audience: e.target.value })} />
          </div>
          <div className="form-group" style={{ marginTop: 10 }}><textarea className="form-textarea" placeholder="E’lon matni..." value={annForm.body} onChange={(e) => setAnnForm({ ...annForm, body: e.target.value })} required /></div>
          <button className="btn btn-primary" type="submit"><Icon name="send" size={14} /> Yuborish</button>
        </form>
      </div>
    )}
    
<div className="card">
  <div className="card-header">
    <div className="card-title">
      E’lonlar ({announcements.length})
    </div>
  </div>

  {announcements.map((a) => (
    <div className="list-item" key={a.id}>
      <div style={{ flex: 1 }}>
        <b>{a.title}</b>
        <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 2 }}>
          {a.body}
        </div>
        <div style={{ fontSize: 11.5, color: "var(--text-muted)", marginTop: 4 }}>
          {a.author} • {a.date}
        </div>
      </div>

      <span className="badge badge-blue">{a.audience}</span>

      <button
        className="btn btn-danger"
        onClick={() => handleDeleteAnnouncement(a.id)}
        style={{ marginLeft: 10 }}
      >
        🗑️ O‘chirish
      </button>
    </div>
  ))}
</div>
</>
);

);

// 3-bosqich (O'qituvchi) bo'limlari
const renderTeacherScheduleSection = () => (
  <div className="card">
    <div className="card-header"><div className="card-title"><Icon name="calendar" /> Mening dars jadvalim ({teacherSubject})</div></div>
    {scheduleList.filter((sc) => teacherClasses.includes(sc.className)).map((sc) => (
      <div className="list-item" key={sc.id}><div><b>{sc.className} — {sc.subject}</b><div style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>{sc.day} • {sc.time} • {sc.room}</div></div><span className="badge badge-gold">{sc.teacher}</span></div>
    ))}
  </div>
);

const renderTeacherAttendanceSection = () => {
  const classStudents = students.filter((s) => s.className === selectedTeacherClass && s.status !== "archived");
  return (
    <div className="card">
      <div className="card-header"><div className="card-title"><Icon name="check" /> Davomat belgilash</div><select className="form-select" style={{ width: 130 }} value={selectedTeacherClass} onChange={(e) => setSelectedTeacherClass(e.target.value)}>{teacherClasses.map((c) => <option key={c} value={c}>{c}</option>)}</select></div>
      {classStudents.map((s) => {
        const st = attendanceMap[s.id] || "present";
        return <div className="list-item" key={s.id}><div><b>{s.name}</b><div style={{ fontSize: 12, color: "var(--text-muted)" }}>Ota-ona: {s.parent}</div></div><div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}><button type="button" className={`btn btn-sm ${st === "present" ? "btn-primary" : "btn-outline"}`} onClick={() => handleSetAttendance(s, "present")}>Keldi</button><button type="button" className={`btn btn-sm ${st === "late" ? "btn-gold" : "btn-outline"}`} onClick={() => handleSetAttendance(s, "late")}>Kechikdi</button><button type="button" className={`btn btn-sm ${st === "excused" ? "btn-primary" : "btn-outline"}`} onClick={() => handleSetAttendance(s, "excused")}>Sababli</button><button type="button" className={`btn btn-sm ${st === "absent" ? "btn-danger" : "btn-outline"}`} onClick={() => handleSetAttendance(s, "absent")}>Sababsiz</button></div></div>;
      })}
    </div>
  );
};

const renderTeacherGradesSection = () => (
  <>
    <div className="card" style={{ marginBottom: 14 }}>
      <div className="card-header"><div className="card-title"><Icon name="award" /> Standart 5 ballik baho qo‘yish</div></div>
      <form onSubmit={handleAddGrade}>
        <div className="grid-3">
          <select className="form-select" value={gradeForm.studentId} onChange={(e) => setGradeForm({ ...gradeForm, studentId: e.target.value })}>{students.filter((s) => teacherClasses.includes(s.className)).map((s) => <option key={s.id} value={s.id}>{s.name} ({s.className})</option>)}</select>
          <select className="form-select" value={gradeForm.score} onChange={(e) => setGradeForm({ ...gradeForm, score: e.target.value })}>{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} ball</option>)}</select>
          <input className="form-input" placeholder="Izoh..." value={gradeForm.comment} onChange={(e) => setGradeForm({ ...gradeForm, comment: e.target.value })} />
        </div>
        <button type="submit" className="btn btn-primary btn-sm" style={{ marginTop: 10 }}>Baho qo‘yish</button>
      </form>
    </div>
    <div className="card"><div className="card-header"><div className="card-title">Baholar ro‘yxati (48 soatlik qoida)</div></div>
      {gradesList.map((g) => <div className="list-item" key={g.id}><div><b>{g.studentName} ({g.className}) — {g.subject}</b><div style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>{g.comment} • {g.date} ({g.hoursAgo} soat oldin)</div></div><div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}><span className="badge badge-green">{g.score} / 5</span>{g.hoursAgo <= 48 ? <button type="button" className="btn btn-outline btn-sm" onClick={() => handleQuickEditGrade(g, g.score === 5 ? 4 : 5)}>Tahrirlash</button> : <button type="button" className="btn btn-gold btn-sm" onClick={() => setDirectorReqModal({ open: true, grade: g, newScore: g.score, reason: "" })}>48s+ So‘rov</button>}</div></div>)}
    </div>
  </>
);

const renderTeacherHomeworkSection = () => (
  <>
    <div className="card" style={{ marginBottom: 14 }}><div className="card-header"><div className="card-title"><Icon name="book" /> Uy vazifasi va material joylash</div></div>
      <form onSubmit={handleAddHomework}>
        <div className="grid-2"><select className="form-select" value={hwForm.className} onChange={(e) => setHwForm({ ...hwForm, className: e.target.value })}>{teacherClasses.map((c) => <option key={c} value={c}>{c}</option>)}</select><input className="form-input" placeholder="Muddat (25.12.2026)" value={hwForm.dueDate} onChange={(e) => setHwForm({ ...hwForm, dueDate: e.target.value })} /></div>
        <div className="grid-2" style={{ marginTop: 10 }}><input className="form-input" placeholder="Vazifa sarlavhasi" value={hwForm.title} onChange={(e) => setHwForm({ ...hwForm, title: e.target.value })} required /><input className="form-input" placeholder="Dars materiali (masalan: 50-bet PDF)" value={hwForm.material} onChange={(e) => setHwForm({ ...hwForm, material: e.target.value })} /></div>
        <button type="submit" className="btn btn-primary btn-sm" style={{ marginTop: 10 }}>Joylash</button>
      </form>
    </div>
    <div className="card"><div className="card-header"><div className="card-title">Topshirilgan vazifalar ({submissionsList.length})</div></div>{submissionsList.map((sub) => <div className="list-item" key={sub.id}><div><b>{sub.studentName} ({sub.className}) — {sub.fileName}</b><div style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>{sub.answer}</div></div><span className={`badge ${sub.score ? "badge-green" : "badge-blue"}`}>{sub.score ? `${sub.score} / 5` : "Tekshirilmoqda"}</span></div>)}</div>
  </>
);

const renderParentMessagesSection = () => {
  const childIds = currentUser.childrenIds || [];
  const activeChild = students.find((s) => s.id === selectedChildId && childIds.includes(s.id))
    || students.find((s) => childIds.includes(s.id));
  const visibleMessages = messagesList.filter((m) =>
    activeChild && String(m.toName || "").includes(activeChild.name)
  );

  return (
    <>
      <div className="card" style={{ marginBottom: 14 }}>
        <div className="card-header"><div className="card-title"><Icon name="message" /> O‘qituvchi bilan yozishish</div></div>
        {activeChild ? (
          <>
            <div className="notice-box">Xabarlar {activeChild.name} ({activeChild.className}) bo‘yicha yuboriladi.</div>
            <form onSubmit={handleParentSendMessage}>
              <div className="form-group">
                <label className="form-label">O‘qituvchi</label>
                <select className="form-select" value={parentMsgTeacher} onChange={(e) => setParentMsgTeacher(e.target.value)}>
                  {teachers.map((tc) => <option key={tc.id} value={tc.name}>{tc.name} ({tc.subject})</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Xabar</label>
                <textarea className="form-textarea" placeholder="O‘qituvchiga xabar..." value={parentMsgText} onChange={(e) => setParentMsgText(e.target.value)} required />
              </div>
              <button type="submit" className="btn btn-primary btn-sm"><Icon name="send" size={14} /> Yuborish</button>
            </form>
          </>
        ) : <p>Farzand ma’lumotlari topilmadi. Administratorga murojaat qiling.</p>}
      </div>
      <div className="card">
        <div className="card-header"><div className="card-title">Xabarlar tarixi ({visibleMessages.length})</div></div>
        {visibleMessages.length ? visibleMessages.map((m) => (
          <div className="list-item" key={m.id}>
            <div><b>{m.toRole}: {m.toName}</b><div style={{ fontSize: 13, color: "var(--text-secondary)" }}>{m.text}</div></div>
            <span className="badge badge-blue">{m.time}</span>
          </div>
        )) : <p style={{ color: "var(--text-muted)", fontSize: 13 }}>Hozircha ushbu farzand bo‘yicha xabarlar yo‘q.</p>}
      </div>
    </>
  );
};


const getParentActiveChild = () => {
  const childIds = currentUser?.childrenIds || [];
  return students.find((student) => student.id === selectedChildId && childIds.includes(student.id))
    || students.find((student) => childIds.includes(student.id))
    || null;
};

const renderParentChildPicker = (heading) => {
  const childIds = currentUser?.childrenIds || [];
  const children = students.filter((student) => childIds.includes(student.id));
  return (
    <div className="card" style={{ marginBottom: 14 }}>
      <div className="card-header">
        <div className="card-title"><Icon name="users" /> {heading}</div>
        <select className="form-select" style={{ maxWidth: 260 }} value={String(getParentActiveChild()?.id || "")} onChange={(e) => setSelectedChildId(Number(e.target.value))}>
          {children.map((child) => <option key={child.id} value={child.id}>{child.name} ({child.className})</option>)}
        </select>
      </div>
      {!children.length && <p style={{ color: "var(--text-muted)", fontSize: 13 }}>Farzand ma’lumotlari topilmadi. Administratorga murojaat qiling.</p>}
    </div>
  );
};

const renderParentGradesSection = () => {
  const child = getParentActiveChild();
  const grades = child ? gradesList.filter((grade) => grade.studentId === child.id || grade.studentName === child.name) : [];
  return <>{renderParentChildPicker("Baholarni ko‘rish") }<div className="card"><div className="card-header"><div className="card-title"><Icon name="award" /> {child ? `${child.name} — baholar` : "Baholar"}</div></div>{grades.length ? grades.map((grade) => <div className="list-item" key={grade.id}><div><b>{grade.subject}</b><div style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>{grade.comment || "Izoh yo‘q"} • {grade.date}</div></div><span className="badge badge-green">{grade.score} / 5</span></div>) : <p style={{ color: "var(--text-muted)", fontSize: 13 }}>Hozircha baholar mavjud emas.</p>}</div></>;
};

const renderParentPaymentsSection = () => {
  const child = getParentActiveChild();
  const payments = child ? paymentsList.filter((payment) => payment.studentId === child.id || payment.studentName === child.name) : [];
  return <>{renderParentChildPicker("To‘lovlar tarixini ko‘rish")}<div className="card"><div className="card-header"><div className="card-title"><Icon name="wallet" /> {child ? `${child.name} — to‘lovlar` : "To‘lovlar"}</div><span className="badge badge-blue">{payments.length} ta</span></div>{payments.length ? payments.map((payment) => <div className="list-item" key={payment.id}><div><b>{payment.id} — {payment.note}</b><div style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>{payment.date} • {payment.method}</div></div><div style={{ display: "flex", gap: 8, alignItems: "center" }}><span className="badge badge-green">{formatCurrency(payment.amount)}</span><button type="button" className="btn btn-outline btn-sm" onClick={() => setReceiptModal(payment)}>Kvitansiya</button></div></div>) : <p style={{ color: "var(--text-muted)", fontSize: 13 }}>Ushbu farzand uchun to‘lovlar topilmadi.</p>}</div></>;
};

const renderParentLeavesSection = () => {
  const child = getParentActiveChild();
  const leaves = child ? leavesList.filter((leave) => leave.studentName === child.name || (leave.parent === currentUser.name && leave.className === child.className)) : [];
  return <>{renderParentChildPicker("Ariza yuboriladigan farzand") }<div className="card" style={{ marginBottom: 14 }}><div className="card-header"><div className="card-title"><Icon name="file" /> Darsga kelolmaslik arizasi</div></div>{child ? <form onSubmit={handleParentSubmitLeave}><div className="grid-2"><input className="form-input" placeholder="Sana (22.12.2026)" value={parentLeaveDate} onChange={(e) => setParentLeaveDate(e.target.value)} required /><input className="form-input" placeholder="Sabab..." value={parentLeaveReason} onChange={(e) => setParentLeaveReason(e.target.value)} required /></div><button type="submit" className="btn btn-primary btn-sm" style={{ marginTop: 10 }}><Icon name="send" size={14} /> Ariza yuborish</button></form> : <p>Farzand ma’lumotlari topilmadi.</p>}</div><div className="card"><div className="card-header"><div className="card-title">Arizalar tarixi ({leaves.length})</div></div>{leaves.length ? leaves.map((leave) => <div className="list-item" key={leave.id}><div><b>{leave.studentName} ({leave.date})</b><div style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>{leave.reason}</div></div><span className={`badge ${leave.status === "approved" ? "badge-green" : leave.status === "rejected" ? "badge-red" : "badge-gold"}`}>{leave.status === "approved" ? "Tasdiqlangan" : leave.status === "rejected" ? "Rad etilgan" : "Kutilmoqda"}</span></div>) : <p style={{ color: "var(--text-muted)", fontSize: 13 }}>Hozircha arizalar yo‘q.</p>}</div></>;
};

const renderTeacherMessagesSection = () => (
  <>
    <div className="card" style={{ marginBottom: 14 }}><div className="card-header"><div className="card-title"><Icon name="message" /> O‘quvchi va ota-onalar bilan yozishish</div></div>
      <form onSubmit={handleSendTeacherMessage}>
        <div className="grid-2"><select className="form-select" value={msgRecipientType} onChange={(e) => setMsgRecipientType(e.target.value)}><option value="Ota-ona">Ota-ona</option><option value="O‘quvchi">O‘quvchi</option></select><select className="form-select" value={msgRecipientId} onChange={(e) => setMsgRecipientId(e.target.value)}>{students.filter((s) => teacherClasses.includes(s.className)).map((s) => <option key={s.id} value={s.id}>{msgRecipientType === "Ota-ona" ? `${s.parent} (${s.name})` : s.name}</option>)}</select></div>
        <div className="form-group" style={{ marginTop: 10 }}><textarea className="form-textarea" placeholder="Xabar matni..." value={msgText} onChange={(e) => setMsgText(e.target.value)} required /></div><button type="submit" className="btn btn-primary btn-sm">Yuborish</button>
      </form>
    </div>
    <div className="card"><div className="card-header"><div className="card-title">Xabarlar tarixi</div></div>{messagesList.map((m) => <div className="list-item" key={m.id}><div><b>{m.toRole}: {m.toName}</b><div style={{ fontSize: 13, color: "var(--text-secondary)" }}>{m.text}</div></div><span className="badge badge-blue">{m.time}</span></div>)}</div>
  </>
);

// 4-bosqich (O'quvchi) bo'limlari
const renderStudentScheduleSection = () => {
  const { me } = getStudentProfileContext();
  return <div className="card"><div className="card-header"><div className="card-title"><Icon name="calendar" /> {me?.className} sinf dars jadvali</div></div>{scheduleList.filter((sc) => sc.className === me?.className).map((row) => <div className="list-item" key={row.id}><div><b>{row.subject}</b><div style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>{row.day} • {row.time} • {row.room}</div></div><span className="badge badge-gold">{row.teacher}</span></div>)}</div>;
};

const renderStudentGradesSection = () => {
  const { me, myGrades, computedAvg, myRank, totalInClass } = getStudentProfileContext();
  return <><div className="grid-2" style={{ marginBottom: 14 }}><div className="stat-card"><div><div className="stat-label">{t.stats.avgScore}</div><div className="stat-value">{computedAvg} / 5</div><div className="stat-label">5 ballik baholash</div></div></div><div className="stat-card"><div><div className="stat-label">{t.stats.rank} ({me?.className})</div><div className="stat-value">{myRank} / {totalInClass}</div><div className="stat-label">Boshqalarning bahosi yashirin</div></div></div></div><div className="card"><div className="card-header"><div className="card-title"><Icon name="award" /> Mening baholarim</div></div>{myGrades.map((g) => <div className="list-item" key={g.id}><div><b>{g.subject}</b><div style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>{g.comment} • {g.date}</div></div><span className="badge badge-green">{g.score} / 5</span></div>)}</div></>;
};

const renderStudentHomeworkSection = () => {
  const { me } = getStudentProfileContext();
  return <><div className="card"><div className="card-header"><div className="card-title"><Icon name="book" /> Uy vazifalari va materiallar</div></div>{homeworksList.filter((hw) => hw.className === me?.className).map((hw) => { const sub = submissionsList.find((s) => s.homeworkId === hw.id && s.studentName === me?.name); return <div className="list-item" key={hw.id}><div><b>{hw.title}</b><div style={{ fontSize: 12.5, color: "var(--royal)" }}>Material: {hw.material}</div><div style={{ fontSize: 12, color: "var(--text-muted)" }}>Muddat: {hw.dueDate}</div></div><button type="button" className="btn btn-primary btn-sm" onClick={() => openStudentSubmit(hw)}>{sub ? "Qayta topshirish" : "Topshirish"}</button></div>; })}</div><div className="card" style={{ marginTop: 14 }}><div className="card-header"><div className="card-title"><Icon name="message" /> O‘qituvchiga xabar yozish</div></div><form onSubmit={handleStudentSendMessage}><div className="form-group"><select className="form-select" value={studentMsgTeacher} onChange={(e) => setStudentMsgTeacher(e.target.value)}>{teachers.map((tc) => <option key={tc.id} value={tc.name}>{tc.name} ({tc.subject})</option>)}</select></div><div className="form-group"><textarea className="form-textarea" placeholder="Savolingizni yozing..." value={studentMsgText} onChange={(e) => setStudentMsgText(e.target.value)} required /></div><button type="submit" className="btn btn-gold btn-sm"><Icon name="send" size={14} /> Yuborish</button></form></div></>;
};

const renderDashboard = () => {
const role = currentUser.role;
const hideFinance = role === "administrator" || role === "oqituvchi" || role === "oquvchi";

if (role === "oquvchi") {
  const { me, myRank, totalInClass, computedAvg } = getStudentProfileContext();
  return (
    <>
      <div className="notice-box">
        <Icon name="shield" size={16} />
        <span>O‘quvchi kabineti: siz faqat o‘z baholaringiz va sinfdagi o‘z o‘rningizni ko‘rasiz.</span>
      </div>
      <div className="stats-grid">
        <div className="stat-card">
          <div><div className="stat-label">{t.stats.rank}</div><div className="stat-value">{myRank} / {totalInClass}</div></div>
          <div className="stat-icon icon-gold"><Icon name="award" size={22} /></div>
        </div>
        <div className="stat-card">
          <div><div className="stat-label">{t.stats.avgScore}</div><div className="stat-value">{computedAvg} / 5</div></div>
          <div className="stat-icon icon-green"><Icon name="trendUp" size={22} /></div>
        </div>
        <div className="stat-card">
          <div><div className="stat-label">{t.stats.attendance}</div><div className="stat-value">{me?.attendance ?? 96}%</div></div>
          <div className="stat-icon icon-blue"><Icon name="check" size={22} /></div>
        </div>
      </div>
      <div className="card">
        <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          {studentAvatarData ? (
            <img src={studentAvatarData} alt="Avatar" style={{ width: 56, height: 56, borderRadius: 12, objectFit: "cover" }} />
          ) : (
            <div className="avatar" style={{ width: 56, height: 56 }}>{currentUser.initials}</div>
          )}
          <div style={{ flex: 1 }}>
            <b>{me?.name}</b>
            <div style={{ fontSize: 12.5, color: "var(--text-muted)" }}>Sinf: {me?.className}</div>
          </div>
          <label className="btn btn-outline btn-sm" style={{ cursor: "pointer" }}>
            <Icon name="upload" size={14} /> Rasm yuklash
            <input type="file" accept="image/*" onChange={handleStudentAvatarChange} style={{ display: "none" }} />
          </label>
        </div>
      </div>
      {renderStudentScheduleSection()}
      {renderStudentGradesSection()}
      {renderStudentHomeworkSection()}
      {renderAnnouncementsPage()}
    </>
  );
}

if (role === "otaona") {
  const childIds = currentUser.childrenIds || [1, 12];
  const children = students.filter((s) => childIds.includes(s.id));
  const activeChild = children.find((c) => c.id === selectedChildId) || children[0];
  const childGrades = gradesList.filter((g) => g.studentId === activeChild?.id || g.studentName === activeChild?.name);
  const childPayments = paymentsList.filter((p) => p.studentId === activeChild?.id || p.studentName === activeChild?.name);
  const childLeaves = leavesList.filter((l) => l.studentName === activeChild?.name || l.parent === currentUser.name);

  return (
    <>
      <div className="card">
        <div className="card-header">
          <div className="card-title"><Icon name="users" /> Farzandingizni tanlang</div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {children.map((ch) => (
              <button
                key={ch.id}
                type="button"
                className={`btn btn-sm ${activeChild?.id === ch.id ? "btn-primary" : "btn-outline"}`}
                onClick={() => setSelectedChildId(ch.id)}
              >
                {ch.name} ({ch.className})
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div><div className="stat-label">{t.stats.avgScore}</div><div className="stat-value">{activeChild?.avg} / 5</div></div>
          <div className="stat-icon icon-green"><Icon name="award" size={22} /></div>
        </div>
        <div className="stat-card">
          <div><div className="stat-label">{t.stats.attendance}</div><div className="stat-value">{activeChild?.attendance}%</div></div>
          <div className="stat-icon icon-blue"><Icon name="check" size={22} /></div>
        </div>
        <div className="stat-card">
          <div><div className="stat-label">{t.stats.debt}</div><div className="stat-value">{formatCurrency(activeChild?.debt)}</div></div>
          <div className="stat-icon icon-gold"><Icon name="wallet" size={22} /></div>
        </div>
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title"><Icon name="award" /> {activeChild?.name} baholari</div></div>
        {childGrades.length ? childGrades.map((g) => (
          <div className="list-item" key={g.id}>
            <div>
              <b>{g.subject}</b>
              <div style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>{g.comment} • {g.date}</div>
            </div>
            <span className="badge badge-green">{g.score} / 5</span>
          </div>
        )) : <div style={{ fontSize: 13, color: "var(--text-muted)" }}>Hozircha baholar mavjud emas.</div>}
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title"><Icon name="wallet" /> To‘lovlar va kvitansiyalar</div></div>
        {childPayments.length ? childPayments.map((p) => (
          <div className="list-item" key={p.id}>
            <div>
              <b>{p.id} — {p.note}</b>
              <div style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>{p.date} • {p.method}</div>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span className="badge badge-green">{formatCurrency(p.amount)}</span>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setReceiptModal(p)}>Kvitansiya</button>
            </div>
          </div>
        )) : <div style={{ fontSize: 13, color: "var(--text-muted)" }}>To‘lovlar tarixi bo‘sh.</div>}
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title"><Icon name="file" /> Darsga kelolmaslik arizasini yuborish</div></div>
        <form onSubmit={handleParentSubmitLeave}>
          <div className="grid-2">
            <input className="form-input" placeholder="Sana (22.12.2026)" value={parentLeaveDate} onChange={(e) => setParentLeaveDate(e.target.value)} required />
            <input className="form-input" placeholder="Sabab..." value={parentLeaveReason} onChange={(e) => setParentLeaveReason(e.target.value)} required />
          </div>
          <div style={{ marginTop: 10 }}>
            <button type="submit" className="btn btn-primary btn-sm"><Icon name="send" size={14} /> Ariza yuborish</button>
          </div>
        </form>
        <div style={{ marginTop: 12 }}>
          {childLeaves.map((lv) => (
            <div className="list-item" key={lv.id}>
              <div>
                <b>{lv.studentName} ({lv.date})</b>
                <div style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>{lv.reason}</div>
              </div>
              <span className={`badge ${lv.status === "approved" ? "badge-green" : lv.status === "rejected" ? "badge-red" : "badge-gold"}`}>
                {lv.status === "approved" ? "Tasdiqlangan" : lv.status === "rejected" ? "Rad etilgan" : "Kutilmoqda"}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title"><Icon name="message" /> O‘qituvchi bilan yozishish</div></div>
        <form onSubmit={handleParentSendMessage}>
          <div className="form-group">
            <select className="form-select" value={parentMsgTeacher} onChange={(e) => setParentMsgTeacher(e.target.value)}>
              {teachers.map((tc) => <option key={tc.id} value={tc.name}>{tc.name} ({tc.subject})</option>)}
            </select>
          </div>
          <div className="form-group">
            <textarea className="form-textarea" placeholder="O‘qituvchiga xabar..." value={parentMsgText} onChange={(e) => setParentMsgText(e.target.value)} required />
          </div>
          <button type="submit" className="btn btn-gold btn-sm"><Icon name="send" size={14} /> Yuborish</button>
        </form>
      </div>

      {renderAnnouncementsPage()}
    </>
  );
}

if (role === "direktor") {
  const pendingReqs = gradeChangeRequests.filter((r) => r.status === "pending").length;
  const totalRevenue = paymentsList.reduce((acc, p) => acc + Number(p.amount || 0), 0) + 50400000;
  const totalExpense = expensesList.reduce((acc, ex) => acc + Number(ex.amount || 0), 0);
  const totalPaidSalary = salariesList.filter((s) => s.status === "paid").reduce((acc, s) => acc + Number(s.amount || 0), 0);
  const netProfit = totalRevenue - totalExpense - totalPaidSalary;

  return (
    <>
      <div className="notice-box">
        <Icon name="shield" size={16} />
        <span>Direktor boshqaruv paneli: barcha moliyaviy, akademik va xavfsizlik nazorati sizda.</span>
      </div>
      <div className="stats-grid">
        <div className="stat-card">
          <div><div className="stat-label">{t.stats.students}</div><div className="stat-value">{students.filter((s) => s.status !== "archived").length}</div></div>
          <div className="stat-icon icon-blue"><Icon name="users" size={22} /></div>
        </div>
        <div className="stat-card">
          <div><div className="stat-label">{t.stats.revenue}</div><div className="stat-value">{formatCurrency(totalRevenue)}</div></div>
          <div className="stat-icon icon-green"><Icon name="trendUp" size={22} /></div>
        </div>
        <div className="stat-card">
          <div><div className="stat-label">{t.stats.profit}</div><div className="stat-value">{formatCurrency(netProfit)}</div></div>
          <div className="stat-icon icon-gold"><Icon name="wallet" size={22} /></div>
        </div>
        <div className="stat-card">
          <div><div className="stat-label">48s+ so‘rovlar</div><div className="stat-value">{pendingReqs} ta</div></div>
          <div className="stat-icon icon-red"><Icon name="award" size={22} /></div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title"><Icon name="award" /> 48 soatdan oshgan baho o‘zgartirish so‘rovlari</div>
        </div>
        {gradeChangeRequests.map((req) => (
          <div className="list-item" key={req.id}>
            <div>
              <b>{req.studentName} ({req.className}) — {req.subject}: {req.oldScore} → {req.newScore}</b>
              <div style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>O‘qituvchi: {req.teacher} • Sabab: {req.reason} ({req.date})</div>
            </div>
            <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
              <span className={`badge ${req.status === "approved" ? "badge-green" : req.status === "rejected" ? "badge-red" : "badge-gold"}`}>
                {req.status === "approved" ? "Tasdiqlangan" : req.status === "rejected" ? "Rad etilgan" : "Kutilmoqda"}
              </span>
              {req.status === "pending" && (
                <>
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => handleApproveGradeRequest(req)}>Tasdiqlash</button>
                  <button type="button" className="btn btn-danger btn-sm" onClick={() => handleRejectGradeRequest(req)}>Rad</button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title"><Icon name="lock" /> Foydalanuvchi akkauntlari nazorati</div>
        </div>
        {accounts.map((acc) => (
          <div className="list-item" key={acc.id}>
            <div>
              <b>{acc.name}</b> <span className="badge badge-blue">{t.roles[acc.role]}</span>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{acc.email}</div>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span className={`badge ${acc.status === "blocked" ? "badge-red" : "badge-green"}`}>
                {acc.status === "blocked" ? "Bloklangan" : "Faol"}
              </span>
              {acc.role !== "direktor" && (
                <button
                  type="button"
                  className={`btn btn-sm ${acc.status === "blocked" ? "btn-primary" : "btn-danger"}`}
                  onClick={() => handleToggleAccountStatus(acc)}
                >
                  {acc.status === "blocked" ? "Faollashtirish" : "Bloklash"}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {renderAnnouncementsPage()}
    </>
  );
}

return (
  <>
    <div className="stats-grid">
      <div className="stat-card">
        <div><div className="stat-label">{t.stats.students}</div><div className="stat-value">{students.filter((s) => s.status !== "archived").length}</div></div>
        <div className="stat-icon icon-blue"><Icon name="users" size={22} /></div>
      </div>
      <div className="stat-card">
        <div><div className="stat-label">{t.stats.classes}</div><div className="stat-value">{classesList.length}</div></div>
        <div className="stat-icon icon-gold"><Icon name="calendar" size={22} /></div>
      </div>
      <div className="stat-card">
        <div><div className="stat-label">{t.stats.teachers}</div><div className="stat-value">{teachers.length}</div></div>
        <div className="stat-icon icon-green"><Icon name="award" size={22} /></div>
      </div>
      {!hideFinance && (
        <div className="stat-card">
          <div><div className="stat-label">{t.stats.revenue}</div><div className="stat-value">{formatCurrency(54000000)}</div></div>
          <div className="stat-icon icon-gold"><Icon name="wallet" size={22} /></div>
        </div>
      )}
    </div>
    {role === "administrator" && (
      <div className="notice-box">
        <Icon name="shield" size={16} />
        <span>Administrator rejimi: foyda, xarajat va maosh ma’lumotlari ko‘rsatilmaydi.</span>
      </div>
    )}
    {role === "oqituvchi" && (
      <>
        {renderTeacherScheduleSection()}
        {renderTeacherAttendanceSection()}
      </>
    )}
    {renderAnnouncementsPage()}
  </>
);


};

const renderProfilePage = () => (
  <>
    <div className="card">
      <div className="card-header">
        <div className="card-title"><Icon name="key-round" /> O‘quvchi va ota-onalarga parol berish</div>
        <span className="badge badge-blue">Administrator</span>
      </div>
      <p style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 14 }}>
        Har bir o‘quvchi va uning ota-onasi uchun login alohida ko‘rsatiladi. Parolni administrator belgilaydi yoki yangilaydi. Parol kamida 6 ta belgidan iborat bo‘lishi kerak.
      </p>
      <div className="table-wrap">
        <table>
          <thead><tr><th>O‘quvchi / sinf</th><th>O‘quvchi akkaunti</th><th>Ota-ona akkaunti</th></tr></thead>
          <tbody>
            {students.filter((stu) => stu.status !== "archived").map((stu) => {
              const studentAcc = getStudentAccount(stu);
              const parentAcc = getParentAccount(stu);
              const studentKey = `oquvchi-${stu.id}`;
              const parentKey = `otaona-${stu.id}`;
              return (
                <tr key={`credentials-${stu.id}`}>
                  <td><b>{stu.name}</b><div style={{ fontSize: 12, color: "var(--text-muted)" }}>{stu.className}</div></td>
                  <td>
                    <div style={{ fontSize: 12, marginBottom: 5, color: "var(--text-secondary)" }}>{studentAcc?.email || stu.email || `oquvchi${stu.id}@maktab.uz`}</div>
                    <div style={{ display: "flex", gap: 6, minWidth: 190 }}>
                      <input className="form-input" type="password" autoComplete="new-password" placeholder={studentAcc ? "Yangi parol" : "Parol belgilang"} value={credentialDrafts[studentKey] || ""} onChange={(e) => setCredentialDrafts((prev) => ({ ...prev, [studentKey]: e.target.value }))} />
                      <button type="button" className="btn btn-primary btn-sm" onClick={() => handleAssignCredential(stu, "oquvchi")}>{studentAcc ? "Yangilash" : "Yaratish"}</button>
                    </div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>{studentAcc ? "Akkaunt mavjud" : "Akkaunt hali yaratilmagan"}</div>
                  </td>
                  <td>
                    <div style={{ fontSize: 12, marginBottom: 5, color: "var(--text-secondary)" }}>{parentAcc?.email || `otaona${stu.id}@maktab.uz`}</div>
                    <div style={{ display: "flex", gap: 6, minWidth: 190 }}>
                      <input className="form-input" type="password" autoComplete="new-password" placeholder={parentAcc ? "Yangi parol" : "Parol belgilang"} value={credentialDrafts[parentKey] || ""} onChange={(e) => setCredentialDrafts((prev) => ({ ...prev, [parentKey]: e.target.value }))} />
                      <button type="button" className="btn btn-primary btn-sm" onClick={() => handleAssignCredential(stu, "otaona")}>{parentAcc ? "Yangilash" : "Yaratish"}</button>
                    </div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>{parentAcc ? "Akkaunt mavjud" : "Akkaunt hali yaratilmagan"}</div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
    <div className="card">
      <div className="card-title"><Icon name="info" /> Eslatma</div>
      <p style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 8 }}>
        Bir ota-ona bir nechta farzandga ega bo‘lsa, mavjud ota-ona akkaunti shu farzandlarga biriktiriladi. Har bir farzand uchun yangi ota-ona akkaunti ochilmaydi.
      </p>
    </div>
  </>
);

const renderAuditPage = () => (
  <div className="card">
    <div className="card-header"><div className="card-title">Amallar tarixi (Audit Log)</div><button type="button" className="btn btn-outline btn-sm" onClick={() => downloadCSV("audit_log.csv", ["Foydalanuvchi", "Rol", "Amal", "Vaqt"], auditLogs.map((l) => [l.user, l.role, l.action, l.time]))}><Icon name="download" size={14} /> CSV eksport</button></div>
    {auditLogs.map((log) => <div className="list-item" key={log.id}><div><b>{log.user} <span className="badge badge-blue">{log.role}</span></b><div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 2 }}>{log.action}</div></div><span className="badge badge-gold">{log.time}</span></div>)}
  </div>
);

const renderRulesPage = () => (
  <div className="card">
    <div className="card-header"><div className="card-title">PROJECT_RULES.md</div></div>
    <ul style={{ paddingLeft: 20, lineHeight: 1.9, fontSize: 14, color: "var(--text-secondary)" }}>
      <li>Frontend: React, JavaScript va sof CSS (TypeScript va Tailwind ishlatilmaydi).</li>
      <li>Tillar: O‘zbek (asosiy), Rus va Ingliz.</li>
      <li>Valyuta: so‘m, sana: kun.oy.yil, vaqt: Toshkent vaqti.</li>
      <li>6 ta rol: direktor, menejer, administrator, o‘qituvchi, o‘quvchi, ota-ona.</li>
      <li>O‘qituvchi baho va davomatni 48 soat ichida o‘zgartira oladi, keyin direktor ruxsati kerak.</li>
      <li>Administrator foyda, xarajat va maoshlarni ko‘rmaydi.</li>
    </ul>
  </div>
);

const renderActivePage = () => {
  if (activePage === "dashboard") return renderDashboard();
  if (activePage === "users") return renderUsersPage();
  if (activePage === "schedule") {
    if (currentUser.role === "oqituvchi") return renderTeacherScheduleSection();
    if (currentUser.role === "oquvchi") return renderStudentScheduleSection();
    if (currentUser.role === "otaona") {
      const activeChild = students.find((s) => s.id === selectedChildId) || students[0];
      return <div className="card"><div className="card-header"><div className="card-title">{activeChild?.className} sinf dars jadvali ({activeChild?.name})</div></div>{scheduleList.filter((sc) => sc.className === activeChild?.className).map((row) => <div className="list-item" key={row.id}><div><b>{row.subject}</b><div style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>{row.day} • {row.time} • {row.room}</div></div><span className="badge badge-gold">{row.teacher}</span></div>)}</div>;
    }
    return renderSchedulePage();
  }
  if (activePage === "attendance") return currentUser.role === "oqituvchi" ? renderTeacherAttendanceSection() : renderDashboard();
  if (activePage === "grades") {
    if (currentUser.role === "oqituvchi") return renderTeacherGradesSection();
    if (currentUser.role === "oquvchi") return renderStudentGradesSection();
    if (currentUser.role === "otaona") return renderParentGradesSection();
    return renderDashboard();
  }
  if (activePage === "homework") {
    if (currentUser.role === "oqituvchi") return renderTeacherHomeworkSection();
    if (currentUser.role === "oquvchi") return renderStudentHomeworkSection();
    return renderDashboard();
  }
  if (activePage === "messages") {
    if (currentUser.role === "oqituvchi") return renderTeacherMessagesSection();
    if (currentUser.role === "otaona") return renderParentMessagesSection();
    return renderDashboard();
  }
  if (activePage === "payments") return currentUser.role === "otaona" ? renderParentPaymentsSection() : renderPaymentsPage();
  if (activePage === "leaves") return currentUser.role === "otaona" ? renderParentLeavesSection() : renderLeavesPage();
  if (activePage === "announcements") return renderAnnouncementsPage();
  if (activePage === "audit") return renderAuditPage();
  if (activePage === "rules") return renderRulesPage();
  if (activePage === "profile") return currentUser.role === "administrator" ? renderProfilePage() : renderDashboard();
  return renderDashboard();
};

// =========================================================
// LOGIN EKRANI
// =========================================================
if (!currentUser) {
  return (
    <div className={`app-root ${darkMode ? "dark" : ""}`}>
      <style>{STYLES}</style>
      <div className="login-page">
        <div className="login-card">
          <div className="brand-row" style={{ marginBottom: 20 }}><div className="brand-badge">Z</div><div><h2 style={{ fontSize: 20, fontWeight: 900 }}>{t.brand}</h2><div style={{ fontSize: 12.5, color: "var(--text-muted)" }}>{t.brandSub}</div></div></div>
          <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
            { ["uz", "ru", "en"].map((l) => <button key={l} type="button" className={`btn btn-sm ${lang === l ? "btn-primary" : "btn-outline"}`} onClick={() => setLang(l)}>{l.toUpperCase()}</button>) }
            <button type="button" className="icon-btn" style={{ marginLeft: "auto" }} onClick={() => setDarkMode((d) => !d)}><Icon name={darkMode ? "sun" : "moon"} size={16} /></button>
          </div>
          <h3 style={{ marginBottom: 4 }}>{t.loginTitle}</h3>
          <p style={{ fontSize: 12.5, color: "var(--text-muted)", marginBottom: 14 }}>{t.loginDesc}</p>
          <form onSubmit={handleLogin}>
            <div className="form-group"><label className="form-label">{t.email}</label><input className="form-input" type="email" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} required /></div>
            <div className="form-group"><label className="form-label">{t.password}</label><input className="form-input" type="password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} required /></div>
            {loginError && <div style={{ color: "var(--red)", fontSize: 13, fontWeight: 700, marginBottom: 10 }}>{loginError}</div>}
            <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>{t.loginBtn}</button>
          </form>
          <div style={{ textAlign: "right", marginTop: 8 }}><button type="button" style={{ background: "none", border: "none", color: "var(--royal)", fontSize: 12.5, fontWeight: 700, cursor: "pointer" }} onClick={() => setForgotOpen(true)}>{t.forgotPwd}</button></div>
          <div style={{ marginTop: 18, paddingTop: 14, borderTop: "1px solid var(--border)" }}><div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-muted)" }}>{t.quickDemo}</div><div className="demo-grid">{accounts.map((acc) => <button key={acc.id} type="button" className="btn btn-outline btn-sm" onClick={() => quickLogin(acc.email)}>{t.roles[acc.role]}</button>)}</div></div>
        </div>
      </div>
      {forgotOpen && <div className="modal-backdrop" onClick={() => setForgotOpen(false)}><div className="modal-box" onClick={(e) => e.stopPropagation()}><div className="modal-header"><h3>{t.forgotPwd}</h3><button type="button" className="icon-btn" onClick={() => setForgotOpen(false)}><Icon name="x" /></button></div><div className="modal-body"><p style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 10 }}>Administrator orqali parolni tiklash so‘rovini yuborish uchun emailingizni kiriting.</p><input className="form-input" placeholder="Email" value={forgotEmail} onChange={(e) => setForgotEmail(e.target.value)} /></div><div className="modal-footer"><button type="button" className="btn btn-outline" onClick={() => setForgotOpen(false)}>{t.cancel}</button><button type="button" className="btn btn-primary" onClick={() => { setForgotOpen(false); showToastMsg("Tiklash so‘rovi yuborildi!"); }}>Yuborish</button></div></div></div>}
    </div>
  );
}

// =========================================================
// ASOSIY TIZIM EKRANI
// =========================================================
return (
<div className={`app-root ${darkMode ? "dark" : ""}`}>
<style>{STYLES}</style>

  <div className="layout">
    <div className={`sidebar-overlay ${sidebarOpen ? "open" : ""}`} onClick={() => setSidebarOpen(false)} />

    <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
      <div className="brand-row">
        <div className="brand-badge">Z</div>
        <div>
          <div style={{ fontWeight: 900, fontSize: 16 }}>{t.brand}</div>
          <div style={{ fontSize: 11.5, color: "#94a3b8" }}>{t.roles[currentUser.role]}</div>
        </div>
      </div>

      <div style={{ flex: 1 }}>
        {menuItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav-item ${activePage === item.id ? "active" : ""}`}
            onClick={() => { setActivePage(item.id); setSidebarOpen(false); }}
          >
            <Icon name={item.icon} size={17} />
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      <button type="button" className="nav-item" onClick={handleLogout} style={{ color: "#fca5a5" }}>
        <Icon name="logout" size={17} />
        <span>{t.logout}</span>
      </button>
    </aside>

    <div className="main-area">
      <header className="topbar">
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button type="button" className="icon-btn mobile-menu-btn" onClick={() => setSidebarOpen(true)}>
            <Icon name="menu" />
          </button>
          <div>
            <div style={{ fontWeight: 800, fontSize: 15 }}>{t.nav[activePage] || t.nav.dashboard}</div>
            <div style={{ fontSize: 11.5, color: "var(--text-muted)" }}>{getTashkentDate()} • {tashkentTime} (Toshkent)</div>
          </div>
        </div>

        <div className="topbar-right">
          <div style={{ display: "flex", gap: 4 }}>
            {["uz", "ru", "en"].map((l) => (
              <button key={l} type="button" className={`btn btn-sm ${lang === l ? "btn-primary" : "btn-outline"}`} onClick={() => setLang(l)}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button type="button" className="icon-btn" onClick={() => setDarkMode((d) => !d)}>
            <Icon name={darkMode ? "sun" : "moon"} size={16} />
          </button>
          <div className="avatar">{currentUser.initials}</div>
        </div>
      </header>

      <main className="content">{renderActivePage()}</main>
    </div>
  </div>

  {/* Kvitansiya modali */}
  {receiptModal && (
    <div className="modal-backdrop" onClick={() => setReceiptModal(null)}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Kvitansiya — {receiptModal.id}</h3>
          <button type="button" className="icon-btn" onClick={() => setReceiptModal(null)}><Icon name="x" /></button>
        </div>
        <div className="modal-body">
          <p><b>O‘quvchi:</b> {receiptModal.studentName} ({receiptModal.className})</p>
          <p><b>Summa:</b> {formatCurrency(receiptModal.amount)}</p>
          <p><b>Usul:</b> {receiptModal.method}</p>
          <p><b>Sana:</b> {receiptModal.date}</p>
          <p><b>Izoh:</b> {receiptModal.note}</p>
        </div>
        <div className="modal-footer">
          <button type="button" className="btn btn-primary" onClick={() => setReceiptModal(null)}>Yopish</button>
        </div>
      </div>
    </div>
  )}

  {/* 48 soatdan keyin baho o'zgartirish so'rovi modali */}
  {directorReqModal.open && directorReqModal.grade && (
    <div className="modal-backdrop" onClick={() => setDirectorReqModal({ open: false, grade: null, newScore: 5, reason: "" })}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Direktorga 48s+ so‘rov</h3>
          <button type="button" className="icon-btn" onClick={() => setDirectorReqModal({ open: false, grade: null, newScore: 5, reason: "" })}><Icon name="x" /></button>
        </div>
        <form onSubmit={handleSubmitDirectorGradeRequest}>
          <div className="modal-body">
            <p style={{ marginBottom: 10 }}><b>{directorReqModal.grade.studentName}</b> — hozirgi baho: {directorReqModal.grade.score}/5</p>
            <div className="form-group">
              <label className="form-label">Yangi baho</label>
              <select className="form-select" value={directorReqModal.newScore} onChange={(e) => setDirectorReqModal({ ...directorReqModal, newScore: Number(e.target.value) })}>
                {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} ball</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Sabab</label>
              <textarea className="form-textarea" value={directorReqModal.reason} onChange={(e) => setDirectorReqModal({ ...directorReqModal, reason: e.target.value })} required />
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-outline" onClick={() => setDirectorReqModal({ open: false, grade: null, newScore: 5, reason: "" })}>{t.cancel}</button>
            <button type="submit" className="btn btn-gold">So‘rov yuborish</button>
          </div>
        </form>
      </div>
    </div>
  )}

  {/* 4-bosqich (O'quvchi) vazifa topshirish modali */}
  {studentSubmitModal.open && studentSubmitModal.homework && (
    <div className="modal-backdrop" onClick={() => setStudentSubmitModal({ open: false, homework: null })}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Vazifani topshirish — {studentSubmitModal.homework.title}</h3>
          <button type="button" className="icon-btn" onClick={() => setStudentSubmitModal({ open: false, homework: null })}><Icon name="x" /></button>
        </div>
        <form onSubmit={handleStudentSubmitHomework}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Javob matni</label>
              <textarea className="form-textarea" value={studentSubAnswer} onChange={(e) => setStudentSubAnswer(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Fayl biriktirish</label>
              <input type="file" className="form-input" onChange={(e) => { const f = e.target.files?.[0]; if (f) setStudentSubFileName(f.name); }} />
              {studentSubFileName && <div style={{ fontSize: 12, color: "var(--royal)", marginTop: 6 }}>Fayl: {studentSubFileName}</div>}
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-outline" onClick={() => setStudentSubmitModal({ open: false, homework: null })}>{t.cancel}</button>
            <button type="submit" className="btn btn-primary">Topshirish</button>
          </div>
        </form>
      </div>
    </div>
  )}

  {toast && (
    <div className="toast">
      <Icon name="check" color="#f59e0b" />
      <span>{toast}</span>
    </div>
  )}
</div>


);
}

export default App;
