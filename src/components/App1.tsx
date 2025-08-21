import { useState } from "react";
function App1() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [language, setLanguage] = useState<"english" | "vietnamese">("english");
  const styles =
    theme === "light"
      ? { backgroundColor: "white", color: "black", padding: "20px", border: "1px solid gray" }
      : { backgroundColor: "black", color: "white", padding: "20px", border: "1px solid gray" };
  const themeText = theme === "light" ? "Sáng" : "Tối";
  const languageText = language === "english" ? "Tiếng Anh" : "Tiếng Việt";
  return (
    <div>
      <h2>Ứng dụng đổi Theme và Language</h2>
      <div style={{ marginBottom: "15px" }}>
        <button onClick={() => setTheme("light")}>Light</button>
        <button onClick={() => setTheme("dark")} style={{ marginLeft: "10px" }}>Dark</button>
        <button onClick={() => setLanguage("english")} style={{ marginLeft: "10px" }}>English</button>
        <button onClick={() => setLanguage("vietnamese")} style={{ marginLeft: "10px" }}>Vietnamese</button>
      </div>
      <div style={styles}>
        <p><b>Nền:</b> {themeText}</p>
        <p><b>Ngôn ngữ:</b> {languageText}</p>
      </div>
    </div>
  );
}
export default App1;
