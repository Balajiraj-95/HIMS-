import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { NAV } from '../../nav/navConfig';

export default function Sidebar({ mobileOpen, onCloseMobile }) {
  const location = useLocation();
  const [openParents, setOpenParents] = useState(() => {
    const active = NAV.find((n) => n.children?.some((c) => location.pathname.startsWith(c.path)));
    return new Set(active ? [active.id] : ['item-mgmt']);
  });

  function toggleParent(id) {
    setOpenParents((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  return (
    <>
      {/* mobile scrim */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[140] bg-black/40 lg:hidden" onClick={onCloseMobile} />
      )}
      <aside
        className={`fixed lg:sticky top-0 z-[150] flex h-screen w-[272px] flex-shrink-0 flex-col overflow-y-auto bg-primary-dark text-[#DCE8E4] transition-[left] duration-200 ${
          mobileOpen ? 'left-0' : '-left-[280px] lg:left-0'
        }`}
      >
        <div className="flex items-center gap-2.5 border-b border-white/10 px-[18px] py-5">
          <div className="flex h-8 w-8 items-center justify-center rounded-[7px] border border-white/20 bg-gradient-to-br from-[#2E8B77] to-[#1F5C52] text-sm font-extrabold text-white">
            Rx
          </div>
          <div>
            <div className="text-[15px] font-bold tracking-wide text-white">Doxzon</div>
            <div className="font-mono text-[10.5px] uppercase tracking-widest text-[#9FC2B8]">Inventory Module</div>
          </div>
        </div>

        <nav className="flex-1 px-2.5 pb-6 pt-2.5">
          {NAV.map((n) => {
            if (n.leaf) {
              return (
                <div key={n.id} className="mb-0.5">
                  <NavLink
                    to={n.path}
                    end
                    onClick={onCloseMobile}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 rounded-md px-2.5 py-2.5 text-[13px] font-semibold text-[#DCE8E4] ${
                        isActive ? 'bg-primary text-white' : 'hover:bg-white/5'
                      }`
                    }
                  >
                    <span>{n.icon}</span>
                    <span>{n.label}</span>
                  </NavLink>
                </div>
              );
            }
            const isOpen = openParents.has(n.id);
            const isActiveGroup = location.pathname.startsWith(n.path);
            return (
              <div key={n.id} className="mb-0.5">
                <div
                  onClick={() => toggleParent(n.id)}
                  className={`flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2.5 text-[11.5px] font-bold uppercase tracking-wide select-none ${
                    isActiveGroup ? 'text-[#C9E3DB]' : 'text-[#8FB3A9]'
                  } hover:bg-white/5 hover:text-[#C9E3DB]`}
                >
                  <span className="normal-case text-[13px]">{n.icon}</span>
                  <span>{n.label}</span>
                  <span
                    className={`ml-auto text-[10px] text-[#6E9188] transition-transform ${isOpen ? 'rotate-90' : ''}`}
                  >
                    ▸
                  </span>
                </div>
                <div className={`overflow-hidden transition-[max-height] duration-200 ${isOpen ? 'max-h-[600px]' : 'max-h-0'}`}>
                  {n.children.map((c) => (
                    <NavLink
                      key={c.id}
                      to={c.path}
                      onClick={onCloseMobile}
                      className={({ isActive }) =>
                        `relative flex items-center gap-2 rounded-md py-2 pl-[30px] pr-2.5 text-[13px] text-[#B9CFC8] before:absolute before:left-4 before:top-0 before:bottom-0 before:w-px before:bg-white/10 ${
                          isActive ? 'bg-primary font-semibold text-white' : 'hover:bg-white/5 hover:text-white'
                        }`
                      }
                    >
                      <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-current opacity-55" />
                      <span>{c.label}</span>
                    </NavLink>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
