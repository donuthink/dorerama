// 저장소에 쓰지 못한 값은 이번 화면에서만 기억하고, 쓰기에 성공하면 저장소를 다시 기준으로 삼는다.
export function createStoredValue(key: string, storage: () => Storage = () => localStorage) {
  let unsaved: string | null = null;

  return {
    read(): string | null {
      if (unsaved !== null) return unsaved;
      try {
        return storage().getItem(key);
      } catch {
        return null;
      }
    },
    write(value: string) {
      try {
        storage().setItem(key, value);
        unsaved = null;
      } catch {
        unsaved = value;
      }
    },
  };
}
