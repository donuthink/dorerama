import { StarCount } from "@/features/star";
import { Wordmark } from "@/shared/ui";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-20 mx-auto flex h-(--size-bar) max-w-(--size-content) border-b border-fg bg-bg">
      <a
        href="#top"
        className="flex items-center border-r border-fg px-3 focus-cell hover:bg-fg hover:text-bg lg:px-3.5"
      >
        <Wordmark size={16} />
      </a>
      <div className="grow" />
      <StarCount />
    </header>
  );
}
