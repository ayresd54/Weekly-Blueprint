import { useState } from "react";

const COLORS = {
  lucid:      { bg: "#1E1040", border: "#A855F7", text: "#C084FC", dot: "#A855F7" },
  morning:    { bg: "#1C1400", border: "#F59E0B", text: "#FCD34D", dot: "#F59E0B" },
  workout:    { bg: "#200A0A", border: "#EF4444", text: "#FCA5A5", dot: "#EF4444" },
  meditation: { bg: "#160B2C", border: "#8B5CF6", text: "#C4B5FD", dot: "#8B5CF6" },
  work:       { bg: "#071526", border: "#3B82F6", text: "#93C5FD", dot: "#3B82F6" },
  break:      { bg: "#041510", border: "#10B981", text: "#6EE7B7", dot: "#10B981" },
  admin:      { bg: "#021618", border: "#06B6D4", text: "#67E8F9", dot: "#06B6D4" },
  transition: { bg: "#111827", border: "#6B7280", text: "#9CA3AF", dot: "#6B7280" },
  evening:    { bg: "#1A0B00", border: "#F97316", text: "#FED7AA", dot: "#F97316" },
  winddown:   { bg: "#0C0C28", border: "#6366F1", text: "#A5B4FC", dot: "#6366F1" },
  sleep:      { bg: "#060612", border: "#4338CA", text: "#818CF8", dot: "#4338CA" },
};

const officeBlocks = [
  { time: "5:00 AM",  label: "Wake + Dream Journal",   type: "lucid",      icon: "📓", note: "Don't move yet. Recall any dreams. Write them in Notes before they fade." },
  { time: "5:10 AM",  label: "Morning Workout",        type: "workout",    icon: "💪", note: "40 min — lift or cardio. Raises dopamine for hours." },
  { time: "5:50 AM",  label: "Shower + Get Ready",     type: "morning",    icon: "🚿", note: "Prep for office." },
  { time: "6:15 AM",  label: "Meditation",             type: "meditation", icon: "🧘", note: "10–15 min. Breathe, centre, reset." },
  { time: "6:30 AM",  label: "Breakfast + Top 3",      type: "morning",    icon: "🍳", note: "Write exactly 3 priorities. Not a list — only 3." },
  { time: "7:00 AM",  label: "Commute",                type: "transition", icon: "🚗", note: "Podcast or silence. No social media." },
  { time: "8:00 AM",  label: "Work Block 1",           type: "work",       icon: "🧠", note: "90 min deep work. One task. Phone on DND." },
  { time: "9:30 AM",  label: "Break",                  type: "break",      icon: "☕", note: "10 min. Stand, stretch, walk." },
  { time: "9:40 AM",  label: "Work Block 2",           type: "work",       icon: "🧠", note: "90 min. Single task only." },
  { time: "10:10 AM", label: "Reality Check ✦",        type: "lucid",      icon: "👁", note: "Am I dreaming? Push finger to palm. Check text twice. 60 seconds." },
  { time: "11:10 AM", label: "Break",                  type: "break",      icon: "🚶", note: "Move. Outside if possible." },
  { time: "11:20 AM", label: "Admin + Email",          type: "admin",      icon: "📋", note: "Respond, triage, clear inbox." },
  { time: "12:00 PM", label: "Midday Reset + Lunch",   type: "break",      icon: "🥗", note: "Eat, re-check Top 3, short walk." },
  { time: "1:00 PM",  label: "Work Block 3",           type: "work",       icon: "🧠", note: "90 min focus sprint." },
  { time: "2:00 PM",  label: "Reality Check ✦",        type: "lucid",      icon: "👁", note: "Am I dreaming? Pause and check. Stay consistent." },
  { time: "2:30 PM",  label: "Break",                  type: "break",      icon: "💧", note: "Hydrate. 10 min." },
  { time: "2:40 PM",  label: "Work Block 4",           type: "work",       icon: "🧠", note: "Final deep work of the day." },
  { time: "4:30 PM",  label: "Day Wrap + Commute",     type: "transition", icon: "🚗", note: "Note your wins. Close the work loop mentally." },
  { time: "6:00 PM",  label: "Reality Check ✦",        type: "lucid",      icon: "👁", note: "Evening check. The habit needs to be automatic." },
  { time: "7:00 PM",  label: "Evening Workout",        type: "workout",    icon: "🏃", note: "30 min lighter — walk, bike, or stretch." },
  { time: "8:00 PM",  label: "Family / Personal",      type: "evening",    icon: "🏡", note: "Be fully present. Work is done." },
  { time: "9:00 PM",  label: "Wind Down",              type: "winddown",   icon: "🌙", note: "Dim lights. Slow the pace." },
  { time: "9:10 PM",  label: "Shutdown Ritual",        type: "winddown",   icon: "📓", note: "Write tomorrow's Top 3. Close tabs. Clear workspace." },
  { time: "9:30 PM",  label: "No Screens",             type: "winddown",   icon: "📵", note: "Phone face down. Read or stretch." },
  { time: "9:45 PM",  label: "MILD Technique ✦",       type: "lucid",      icon: "🌀", note: "Lie still. Repeat: 'I will know I am dreaming.' Visualize a past dream and become lucid in it." },
  { time: "10:00 PM", label: "Bed",                    type: "sleep",      icon: "😴", note: "7 hours to your 5 AM alarm." },
];

const wfhBlocks = [
  { time: "5:00 AM",  label: "Wake + Dream Journal",   type: "lucid",      icon: "📓", note: "Lie still. Recall dreams before moving. Write in Notes app." },
  { time: "5:10 AM",  label: "Morning Workout",        type: "workout",    icon: "💪", note: "40 min — push hard. No commute rush." },
  { time: "5:50 AM",  label: "Shower",                 type: "morning",    icon: "🚿", note: "Quick reset." },
  { time: "6:15 AM",  label: "Meditation",             type: "meditation", icon: "🧘", note: "15 min. WFH gives you more time — use it." },
  { time: "6:30 AM",  label: "Breakfast + Top 3",      type: "morning",    icon: "🍳", note: "Eat slow. Set your 3 intentions for the day." },
  { time: "7:00 AM",  label: "Work Block 1",           type: "work",       icon: "🧠", note: "90 min. Peak cognitive window — guard it." },
  { time: "8:30 AM",  label: "Break",                  type: "break",      icon: "☕", note: "10 min. No screens." },
  { time: "8:40 AM",  label: "Work Block 2",           type: "work",       icon: "🧠", note: "90 min deep work." },
  { time: "10:00 AM", label: "Reality Check ✦",        type: "lucid",      icon: "👁", note: "Am I dreaming? Consistent checks train your dreaming brain." },
  { time: "10:10 AM", label: "Break",                  type: "break",      icon: "🚶", note: "Walk outside. Fresh air resets focus." },
  { time: "10:20 AM", label: "Work Block 3",           type: "work",       icon: "🧠", note: "90 min — third sprint." },
  { time: "12:00 PM", label: "Midday Reset + Lunch",   type: "break",      icon: "🥗", note: "Longer break today. Walk + eat. Re-check Top 3." },
  { time: "1:00 PM",  label: "Work Block 4",           type: "work",       icon: "🧠", note: "Afternoon focus block." },
  { time: "2:00 PM",  label: "Reality Check ✦",        type: "lucid",      icon: "👁", note: "Pause. Check. Make it automatic." },
  { time: "2:30 PM",  label: "Break",                  type: "break",      icon: "💧", note: "Hydrate. Breathe." },
  { time: "2:40 PM",  label: "Work Block 5 / Admin",   type: "admin",      icon: "📋", note: "Emails, follow-ups, wrap up." },
  { time: "4:30 PM",  label: "Hard Stop",              type: "transition", icon: "✅", note: "Walk away from the desk. Work is done." },
  { time: "6:00 PM",  label: "Reality Check ✦",        type: "lucid",      icon: "👁", note: "Evening check. Lock in the habit." },
  { time: "7:00 PM",  label: "Evening Workout",        type: "workout",    icon: "🏃", note: "30 min lighter — walk, bike, or stretch." },
  { time: "8:00 PM",  label: "Personal Time",          type: "evening",    icon: "🏡", note: "Recharge. Be present." },
  { time: "9:00 PM",  label: "Wind Down",              type: "winddown",   icon: "🌙", note: "Dim lights. Slow pace." },
  { time: "9:10 PM",  label: "Shutdown Ritual",        type: "winddown",   icon: "📓", note: "Write tomorrow's Top 3. Close everything." },
  { time: "9:30 PM",  label: "No Screens",             type: "winddown",   icon: "📵", note: "Phone down. Read or stretch." },
  { time: "9:45 PM",  label: "MILD Technique ✦",       type: "lucid",      icon: "🌀", note: "Repeat your intention. Visualize becoming lucid in a dream. Hold the image as you drift off." },
  { time: "10:00 PM", label: "Bed",                    type: "sleep",      icon: "😴", note: "Rest earned." },
];

const saturdayBlocks = [
  { time: "5:30 AM",  label: "Wake + Dream Journal",   type: "lucid",      icon: "📓", note: "Slight sleep in. Lie still and capture every detail before moving." },
  { time: "6:00 AM",  label: "Morning Workout",        type: "workout",    icon: "💪", note: "45 min — longer weekend session." },
  { time: "6:45 AM",  label: "Shower",                 type: "morning",    icon: "🚿", note: "" },
  { time: "7:00 AM",  label: "Meditation",             type: "meditation", icon: "🧘", note: "20 min — extended practice. No rush." },
  { time: "7:30 AM",  label: "Breakfast",              type: "morning",    icon: "🍳", note: "Slow morning. Blackstone if the mood is right." },
  { time: "8:00 AM",  label: "Free Time / Family",     type: "evening",    icon: "🏡", note: "No work. Errands, outdoors, kids." },
  { time: "10:00 AM", label: "Reality Check ✦",        type: "lucid",      icon: "👁", note: "Keep the habit on weekends. Consistency is everything." },
  { time: "2:00 PM",  label: "Reality Check ✦",        type: "lucid",      icon: "👁", note: "Midday check." },
  { time: "7:00 PM",  label: "Family Evening",         type: "evening",    icon: "🏡", note: "Wind down the day together." },
  { time: "9:00 PM",  label: "Wind Down",              type: "winddown",   icon: "🌙", note: "" },
  { time: "9:45 PM",  label: "MILD + WBTB Prep ✦",    type: "lucid",      icon: "🌀", note: "Set your intention. Optional: set a 3 AM alarm — stay up 20 min, do MILD, return to sleep during peak REM." },
  { time: "10:00 PM", label: "Bed",                    type: "sleep",      icon: "😴", note: "Optional 3 AM WBTB alarm for deeper lucid practice." },
];

const sundayBlocks = [
  { time: "5:00 AM",  label: "Wake + Dream Journal",   type: "lucid",      icon: "📓", note: "If you did WBTB last night, capture everything — rich dream data." },
  { time: "5:30 AM",  label: "Morning Workout",        type: "workout",    icon: "💪", note: "45 min. Set the tone for the whole week." },
  { time: "6:15 AM",  label: "Shower",                 type: "morning",    icon: "🚿", note: "" },
  { time: "6:30 AM",  label: "Meditation",             type: "meditation", icon: "🧘", note: "20 min. Reflect on the week past." },
  { time: "7:00 AM",  label: "Breakfast",              type: "morning",    icon: "🍳", note: "Slow morning." },
  { time: "8:00 AM",  label: "Free Morning",           type: "evening",    icon: "🏡", note: "Family, outdoors, rest. Recharge fully." },
  { time: "10:00 AM", label: "Reality Check ✦",        type: "lucid",      icon: "👁", note: "Stay consistent. Seven days a week." },
  { time: "2:00 PM",  label: "Reality Check ✦",        type: "lucid",      icon: "👁", note: "" },
  { time: "5:00 PM",  label: "Weekly Review",          type: "admin",      icon: "📊", note: "15 min. What worked? What didn't? One priority for the week ahead." },
  { time: "5:15 PM",  label: "Prep Week Ahead",        type: "admin",      icon: "📋", note: "Monday Top 3 ready. Any prep needed tonight?" },
  { time: "7:00 PM",  label: "Family Evening",         type: "evening",    icon: "🏡", note: "Recharge. Tomorrow starts the cycle again." },
  { time: "9:00 PM",  label: "Wind Down",              type: "winddown",   icon: "🌙", note: "Strict tonight. Week starts tomorrow." },
  { time: "9:10 PM",  label: "Shutdown Ritual",        type: "winddown",   icon: "📓", note: "Monday Top 3 confirmed. Workspace clear." },
  { time: "9:30 PM",  label: "No Screens",             type: "winddown",   icon: "📵", note: "Phone down. Early night." },
  { time: "9:45 PM",  label: "MILD Technique ✦",       type: "lucid",      icon: "🌀", note: "Set your intention for vivid dreams. Hold it as you fall asleep." },
  { time: "10:00 PM", label: "Bed",                    type: "sleep",      icon: "😴", note: "7 hours. Week starts strong at 5 AM." },
];

const DAYS = [
  { label: "Mon", date: "Jun 22", type: "office",  blocks: officeBlocks },
  { label: "Tue", date: "Jun 23", type: "office",  blocks: officeBlocks },
  { label: "Wed", date: "Jun 24", type: "wfh",     blocks: wfhBlocks },
  { label: "Thu", date: "Jun 25", type: "office",  blocks: officeBlocks },
  { label: "Fri", date: "Jun 26", type: "wfh",     blocks: wfhBlocks },
  { label: "Sat", date: "Jun 27", type: "weekend", blocks: saturdayBlocks },
  { label: "Sun", date: "Jun 28", type: "weekend", blocks: sundayBlocks },
];

const DAY_TYPE_STYLE = {
  office:  { label: "OFFICE",  color: "#3B82F6" },
  wfh:     { label: "WFH",     color: "#10B981" },
  weekend: { label: "WEEKEND", color: "#F97316" },
};

const LEGEND = [
  { type: "lucid",      label: "Lucid Dreaming" },
  { type: "morning",    label: "Morning" },
  { type: "workout",    label: "Workout" },
  { type: "meditation", label: "Meditation" },
  { type: "work",       label: "Work Block" },
  { type: "break",      label: "Break" },
  { type: "admin",      label: "Admin" },
  { type: "winddown",   label: "Wind Down" },
  { type: "sleep",      label: "Sleep" },
];

export default function WeeklySchedule() {
  const [activeDay, setActiveDay] = useState(0);
  const [expanded, setExpanded] = useState(null);
  const [checked, setChecked] = useState({});

  const day = DAYS[activeDay];
  const dayKey = `${activeDay}`;
  const dayChecked = checked[dayKey] || {};
  const total = day.blocks.length;
  const done = Object.values(dayChecked).filter(Boolean).length;
  const pct = Math.round((done / total) * 100);

  const toggle = (i) => {
    setChecked(prev => ({
      ...prev,
      [dayKey]: { ...(prev[dayKey] || {}), [i]: !((prev[dayKey] || {})[i]) }
    }));
  };

  const resetDay = () => setChecked(prev => ({ ...prev, [dayKey]: {} }));

  return (
    <div style={{
      background: "#0D1117",
      minHeight: "100vh",
      fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
      color: "#F0F6FC",
      maxWidth: 480,
      margin: "0 auto",
    }}>

      {/* Header */}
      <div style={{
        padding: "18px 16px 10px",
        borderBottom: "1px solid #21262D",
        background: "#0D1117",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 2 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span style={{ fontSize: 20, fontWeight: 800, letterSpacing: "-0.5px" }}>Weekly Blueprint</span>
            <span style={{ fontSize: 11, color: "#6B7280", fontWeight: 500, letterSpacing: "0.05em" }}>JUN 22–28</span>
          </div>
        </div>
        <div style={{ fontSize: 11, color: "#6B7280", letterSpacing: "0.04em" }}>
          ADHD · LUCID DREAMING · DISCIPLINE
        </div>
      </div>

      {/* Day tabs */}
      <div style={{
        display: "flex",
        overflowX: "auto",
        gap: 4,
        padding: "10px 12px",
        borderBottom: "1px solid #21262D",
        scrollbarWidth: "none",
        background: "#0D1117",
        position: "sticky",
        top: 62,
        zIndex: 9,
      }}>
        {DAYS.map((d, i) => {
          const active = i === activeDay;
          const c = DAY_TYPE_STYLE[d.type];
          const dk = `${i}`;
          const dc = checked[dk] || {};
          const dp = Math.round((Object.values(dc).filter(Boolean).length / d.blocks.length) * 100);
          return (
            <button key={i} onClick={() => { setActiveDay(i); setExpanded(null); }} style={{
              flex: "0 0 auto",
              background: active ? "#161B22" : "transparent",
              border: active ? `1px solid ${c.color}` : "1px solid #21262D",
              borderRadius: 8,
              padding: "6px 10px",
              cursor: "pointer",
              textAlign: "center",
              minWidth: 52,
              position: "relative",
              transition: "all 0.15s",
            }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: active ? "#F0F6FC" : "#6B7280" }}>{d.label}</div>
              <div style={{ fontSize: 9, color: active ? c.color : "#4B5563", fontWeight: 600, letterSpacing: "0.04em", marginTop: 1 }}>
                {dp > 0 ? `${dp}%` : d.date.split(" ")[1]}
              </div>
            </button>
          );
        })}
      </div>

      {/* Progress bar + day header */}
      <div style={{ padding: "12px 16px 6px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <div>
            <span style={{ fontSize: 17, fontWeight: 700 }}>{day.label}day</span>
            <span style={{ fontSize: 13, color: "#6B7280", marginLeft: 8 }}>{day.date}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{
              fontSize: 10, fontWeight: 700, letterSpacing: "0.08em",
              color: DAY_TYPE_STYLE[day.type].color,
              background: DAY_TYPE_STYLE[day.type].color + "20",
              padding: "3px 8px", borderRadius: 4,
            }}>
              {DAY_TYPE_STYLE[day.type].label}
            </span>
            {done > 0 && (
              <button onClick={resetDay} style={{
                background: "transparent", border: "1px solid #21262D",
                borderRadius: 4, padding: "3px 8px", cursor: "pointer",
                fontSize: 10, color: "#6B7280",
              }}>Reset</button>
            )}
          </div>
        </div>

        {/* Progress */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ flex: 1, height: 4, background: "#21262D", borderRadius: 2, overflow: "hidden" }}>
            <div style={{
              height: "100%",
              width: `${pct}%`,
              background: pct === 100 ? "#10B981" : DAY_TYPE_STYLE[day.type].color,
              borderRadius: 2,
              transition: "width 0.3s ease",
            }} />
          </div>
          <span style={{ fontSize: 11, color: "#6B7280", minWidth: 40, textAlign: "right" }}>
            {done}/{total} {pct === 100 ? "✓" : ""}
          </span>
        </div>
      </div>

      {/* Checklist blocks */}
      <div style={{ padding: "4px 12px 110px" }}>
        {day.blocks.map((block, i) => {
          const c = COLORS[block.type] || COLORS.morning;
          const isChecked = !!(dayChecked[i]);
          const isExpanded = expanded === i;
          return (
            <div key={i} style={{ display: "flex", gap: 10, marginBottom: 4 }}>
              {/* Time */}
              <div style={{ width: 56, flexShrink: 0, paddingTop: 13, textAlign: "right" }}>
                <span style={{ fontSize: 10, color: isChecked ? "#374151" : "#4B5563", fontWeight: 500, fontVariantNumeric: "tabular-nums" }}>
                  {block.time}
                </span>
              </div>

              {/* Timeline dot */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 16, flexShrink: 0 }}>
                <div style={{
                  width: 8, height: 8, borderRadius: "50%",
                  background: isChecked ? "#10B981" : c.dot,
                  marginTop: 15, flexShrink: 0,
                  transition: "background 0.2s",
                }} />
                {i < day.blocks.length - 1 && (
                  <div style={{ width: 1, flex: 1, background: "#21262D", marginTop: 3 }} />
                )}
              </div>

              {/* Card */}
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    background: isChecked ? "#0D1117" : c.bg,
                    border: isChecked ? "1px solid #21262D" : `1px solid ${c.border}30`,
                    borderLeft: isChecked ? "3px solid #374151" : `3px solid ${c.border}`,
                    borderRadius: 8,
                    padding: "9px 12px",
                    marginBottom: 2,
                    transition: "all 0.2s",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    {/* Checkbox */}
                    <div
                      onClick={() => toggle(i)}
                      style={{
                        width: 20, height: 20, borderRadius: 6, flexShrink: 0,
                        border: isChecked ? "2px solid #10B981" : `2px solid ${c.border}60`,
                        background: isChecked ? "#10B981" : "transparent",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        cursor: "pointer", transition: "all 0.15s",
                      }}
                    >
                      {isChecked && <span style={{ color: "#fff", fontSize: 12, fontWeight: 700, lineHeight: 1 }}>✓</span>}
                    </div>

                    <span style={{ fontSize: 14 }}>{block.icon}</span>

                    <span
                      onClick={() => setExpanded(isExpanded ? null : i)}
                      style={{
                        fontSize: 13, fontWeight: 600,
                        color: isChecked ? "#4B5563" : c.text,
                        flex: 1, cursor: "pointer",
                        textDecoration: isChecked ? "line-through" : "none",
                        transition: "all 0.2s",
                      }}
                    >
                      {block.label}
                    </span>

                    {block.note && (
                      <span
                        onClick={() => setExpanded(isExpanded ? null : i)}
                        style={{ fontSize: 10, color: "#4B5563", cursor: "pointer" }}
                      >
                        {isExpanded ? "▲" : "▼"}
                      </span>
                    )}
                  </div>

                  {isExpanded && block.note && (
                    <div style={{
                      marginTop: 8, fontSize: 12, color: "#8B949E", lineHeight: 1.5,
                      borderTop: `1px solid ${c.border}20`, paddingTop: 8,
                    }}>
                      {block.note}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div style={{
        position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
        width: "100%", maxWidth: 480,
        background: "#0D1117", borderTop: "1px solid #21262D", padding: "10px 12px",
      }}>
        <div style={{ display: "flex", overflowX: "auto", gap: 8, scrollbarWidth: "none" }}>
          {LEGEND.map(l => (
            <div key={l.type} style={{ display: "flex", alignItems: "center", gap: 4, flexShrink: 0 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: COLORS[l.type].dot }} />
              <span style={{ fontSize: 9, color: "#6B7280", whiteSpace: "nowrap", fontWeight: 500 }}>{l.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
