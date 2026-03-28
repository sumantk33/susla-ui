import {
  createContext,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export type ModalOpenOptions = {
  title?: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  className?: string;
  showCloseButton?: boolean;
  /** Called when the modal closes (X, overlay, Escape, or `close()`). */
  onClose?: () => void;
};

type ModalContextValue = {
  open: (options: ModalOpenOptions) => void;
  close: () => void;
};

const ModalContext = createContext<ModalContextValue | null>(null);

type ModalProviderProps = {
  children: ReactNode;
};

function ModalProvider({ children }: ModalProviderProps) {
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<ModalOpenOptions | null>(null);
  const optionsRef = useRef<ModalOpenOptions | null>(null);

  const close = useCallback(() => {
    setOpen((wasOpen) => {
      if (wasOpen) {
        optionsRef.current?.onClose?.();
      }
      return false;
    });
  }, []);

  const openModal = useCallback((opts: ModalOpenOptions) => {
    optionsRef.current = opts;
    setOptions(opts);
    setOpen(true);
  }, []);

  const handleOpenChange = useCallback(
    (next: boolean) => {
      if (next) setOpen(true);
      else close();
    },
    [close],
  );

  useEffect(() => {
    if (!open) {
      optionsRef.current = null;
      setOptions(null);
    }
  }, [open]);

  return (
    <ModalContext value={{ open: openModal, close }}>
      {children}
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogClose className="cursor-pointer" />
        {options != null ? (
          <DialogContent
            className={options.className}
            showCloseButton={options.showCloseButton ?? true}
          >
            <DialogHeader>
              {options.title != null ? (
                <DialogTitle>{options.title}</DialogTitle>
              ) : (
                <DialogTitle className="sr-only">Dialog</DialogTitle>
              )}
              {options.description != null ? (
                <DialogDescription>{options.description}</DialogDescription>
              ) : null}
            </DialogHeader>
            {options.children}
            {options.footer != null ? (
              <DialogFooter>{options.footer}</DialogFooter>
            ) : null}
          </DialogContent>
        ) : null}
      </Dialog>
    </ModalContext>
  );
}

export { ModalProvider, ModalContext };
