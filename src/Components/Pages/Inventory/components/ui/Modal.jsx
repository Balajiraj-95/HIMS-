import { useUI } from '../../context/UIContext';

export default function Modal() {
  const { modal, closeModal } = useUI();
  if (!modal) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[rgba(15,22,35,0.5)] p-5 backdrop-blur-[1px]"
      onClick={(e) => e.target === e.currentTarget && closeModal()}
    >
      <div
        className={`flex max-h-[88vh] w-full flex-col overflow-hidden rounded-xl bg-white shadow-2xl animate-[pop_.14s_ease] ${
          modal.wide ? 'max-w-[920px]' : 'max-w-[640px]'
        }`}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <div className="text-[15.5px] font-extrabold text-ink">{modal.title}</div>
            {modal.subtitle ? <div className="mt-0.5 text-[11.5px] text-muted">{modal.subtitle}</div> : null}
          </div>
          <button
            onClick={closeModal}
            className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-white text-muted hover:text-ink"
          >
            ✕
          </button>
        </div>
        <div className="overflow-y-auto p-5">{modal.body}</div>
        {modal.footer ? (
          <div className="flex justify-end gap-2 border-t border-border bg-surface-2 px-5 py-3.5">{modal.footer}</div>
        ) : null}
      </div>
    </div>
  );
}
