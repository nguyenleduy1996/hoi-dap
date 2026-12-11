// Danh sách người trả lời (Ban lãnh đạo IT)
export const PEOPLE = [
  { id: "jonathan", name: "Jonathan To",    title: "Giám đốc Bộ phận IT",                       icon: "👑", color: "#b45309", bg: "linear-gradient(135deg,#fde68a,#f59e0b)" },
  { id: "chivas",   name: "Chivas Cao",     title: "Trưởng phòng CNTT · Bảo mật & Hạ tầng",     icon: "🛡️", color: "#1e3a8a", bg: "linear-gradient(135deg,#bfdbfe,#3b82f6)" },
  { id: "jack",     name: "Jack Trần",      title: "Giám sát Quản trị mạng",                    icon: "🌐", color: "#0f766e", bg: "linear-gradient(135deg,#99f6e4,#14b8a6)" },
  { id: "jackson",  name: "Jackson Trương", title: "Giám sát Hỗ trợ kỹ thuật",                  icon: "🛠️", color: "#9a3412", bg: "linear-gradient(135deg,#fed7aa,#f97316)" },
  { id: "leo",      name: "Leo Lê",         title: "Phó phòng CNTT · Phần mềm",                 icon: "💻", color: "#6b21a8", bg: "linear-gradient(135deg,#e9d5ff,#a855f7)" },
  { id: "alax",     name: "Alex Nguyễn",    title: "Trưởng nhóm Kỹ thuật AI",                   icon: "🤖", color: "#be185d", bg: "linear-gradient(135deg,#fbcfe8,#ec4899)" },
  { id: "willy",    name: "Willy",          title: "Millen",                                     icon: "🚀", color: "#4d7c0f", bg: "linear-gradient(135deg,#d9f99d,#84cc16)" },
  { id: "jindo",    name: "Jindo",          title: "Ashton",                                     icon: "⚡", color: "#0e7490", bg: "linear-gradient(135deg,#a5f3fc,#06b6d4)" },
];

export const ANYONE = { id: "", name: "Ai cũng được", title: "Ban lãnh đạo IT", icon: "🙋", color: "#374151", bg: "linear-gradient(135deg,#e5e7eb,#9ca3af)" };

export const findPerson = (id) => PEOPLE.find((p) => p.id === id) || ANYONE;
