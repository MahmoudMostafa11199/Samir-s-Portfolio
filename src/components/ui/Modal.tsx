'use client';

import { useOutsideClick } from '@/hooks/useOutsideClick';
import { X } from 'lucide-react';
import {
  cloneElement,
  createContext,
  MouseEventHandler,
  ReactElement,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';
import { createPortal } from 'react-dom';

interface ModalContextType {
  openName: string;
  open: (name: string) => void;
  close: () => void;
}
type OpenProps = {
  children: ReactElement<{ onClick?: MouseEventHandler }>;
  opens: string;
};
type WindowProps = {
  children: ReactElement<{ onClose?: () => void }>;
  name: string;
};
type ModalProps = {
  openOnMount?: string;
  children: ReactNode;
};

//
const ModalContext = createContext<ModalContextType | undefined>(undefined);

//
function Modal({ openOnMount, children }: ModalProps) {
  const [openName, setOpenName] = useState<string>(openOnMount ?? '');

  const close = () => setOpenName('');
  const open = setOpenName;

  useEffect(
    function () {
      if (openName) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = 'auto';
      }

      return () => {
        document.body.style.overflow = 'auto';
      };
    },
    [openName],
  );

  return (
    <ModalContext.Provider value={{ openName, open, close }}>
      {children}
    </ModalContext.Provider>
  );
}

//
function useModal() {
  const context = useContext(ModalContext);

  if (!context) throw new Error('useModal must be used within Modal');
  return context;
}

//
function Open({ opens, children }: OpenProps) {
  const { open } = useModal();

  return cloneElement(children, { onClick: () => open(opens) });
}

//
function Window({ name, children }: WindowProps) {
  const { close, openName } = useModal();
  const ref = useOutsideClick(close);

  if (openName !== name) return null;

  return createPortal(
    <div
      className="fixed inset-0 w-full h-full bg-gray-100/50 backdrop-blur-xs z-1000 transition-all duration-500 dark:bg-gray-900/50"
      data-modal-portal
      onClick={close}
    >
      <div
        ref={ref}
        className="fixed top-1/2 left-1/2 -translate-1/2 w-[calc(100%-4rem)] md:w-max sm:max-w-3xl max-h-[85dvh] bg-gray-50 px-7 py-8 shadow-lg rounded overflow-y-auto overflow-x-hidden transition-all duration-500 dark:bg-gray-800"
      >
        <button
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition cursor-pointer"
          onClick={close}
        >
          <X className="w-6 h-6" />
        </button>

        <div>{cloneElement(children, { onClose: close })}</div>
      </div>
    </div>,
    document.body,
  );
}

// 4)
Modal.Open = Open;
Modal.Window = Window;

//
export default Modal;
