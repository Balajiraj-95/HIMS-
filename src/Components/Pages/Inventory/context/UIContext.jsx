import { createContext, useCallback, useContext, useRef, useState } from "react";
import { Modal, Drawer, Toast, BarChart } from "../components/ui";

const UIContext = createContext(null);

export function UIProvider({ children }) {
  const [modal, setModal] = useState(null);
  const [drawer, setDrawer] = useState(null);
  const [toastMsg, setToastMsg] = useState(null);
  const toastTimer = useRef(null);

  const openModal = useCallback((config) => setModal(config), []);
  const closeModal = useCallback(() => setModal(null), []);

  const openDrawer = useCallback((config) => {
    const firstTab = config.activeTab || Object.keys(config.tabs)[0];
    setDrawer({ ...config, activeTab: firstTab });
  }, []);

  const closeDrawer = useCallback(() => setDrawer(null), []);

  const setDrawerTab = useCallback((tab) => {
    setDrawer((d) => (d ? { ...d, activeTab: tab } : d));
  }, []);

  const toast = useCallback((msg) => {
    setToastMsg(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(null), 2600);
  }, []);

  return (
    <UIContext.Provider
      value={{
        modal,
        openModal,
        closeModal,
        drawer,
        openDrawer,
        closeDrawer,
        setDrawerTab,
        toastMsg,
        toast,
        
      }}
    >
      {children}

      <Modal />
      <Drawer />
      <Toast />
     
    </UIContext.Provider>
  );
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used within a UIProvider");
  return ctx;
}