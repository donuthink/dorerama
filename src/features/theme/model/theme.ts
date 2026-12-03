export const THEMES = ["system", "light", "dark"] as const;

export type Theme = (typeof THEMES)[number];

export const THEME_KEY = "dorerama:theme";

export function parseTheme(stored: string | null): Theme {
  return THEMES.find((theme) => theme === stored) ?? "system";
}

// 첫 화면을 그리기 전에 저장한 테마를 <html>에 붙여 깜빡임을 막는다.
export const themeInitScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(THEME_KEY)});if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}})()`;
