const DEFAULT_TECHS = [
  "Flutter",
  "Dart",
  "SQLite (sqflite)",
  "socket_io_client",
  "Workmanager",
  "speech_to_text",
  "fl_chart",
  "Google AdMob",
  "Node.js",
  "TypeScript",
  "Express",
  "Socket.IO",
  "JWT",
  "PostgreSQL",
];

export default function TechStack({ techs = DEFAULT_TECHS }: { techs?: string[] }) {
  return (
    <div className="stack">
      {techs.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}
