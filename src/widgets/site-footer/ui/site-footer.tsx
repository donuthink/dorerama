import { ThemeSwitch } from "@/features/theme";

export function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-(--size-content) text-small">
      <div className="flex h-(--size-cell) justify-end border-b border-line">
        <ThemeSwitch />
      </div>
      <p className="px-3 pt-4 pb-14 text-fg-sub lg:px-3.5">
        작품 정보는 각 방송국 공식 페이지에서 모았습니다. 국내 OTT 공개 여부는 바뀔 수 있습니다.
      </p>
    </footer>
  );
}
