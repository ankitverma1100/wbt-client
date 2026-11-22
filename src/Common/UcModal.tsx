import type { ReactNode } from "react";

interface Props {
  open: boolean;
  title?: ReactNode;
  onClose?: () => void;
  children: ReactNode;
  size?: "sm" | "lg" | "xl";
  className?: string;
  bodyClassName?: string;
  footer?: ReactNode;
}

/** Bootstrap-5 modal markup, styled by the unicric stylesheet. */
const UcModal = ({
  open,
  title,
  onClose,
  children,
  size,
  className = "",
  bodyClassName = "",
  footer,
}: Props) => {
  if (!open) return null;

  return (
    <>
      <div
        className={`fade modal show ${className}`.trim()}
        role="dialog"
        tabIndex={-1}
        style={{ display: "block" }}
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose?.();
        }}>
        <div
          className={`modal-dialog modal-dialog-scrollable ${
            size ? `modal-${size}` : ""
          }`.trim()}>
          <div className="modal-content">
            {title !== undefined || onClose ? (
              <div className="modal-header">
                <div className="modal-title h4">{title}</div>
                {onClose ? (
                  <button
                    type="button"
                    className="btn-close"
                    aria-label="Close"
                    onClick={onClose}
                  />
                ) : null}
              </div>
            ) : null}
            <div className={`modal-body ${bodyClassName}`.trim()}>
              {children}
            </div>
            {footer ? <div className="modal-footer">{footer}</div> : null}
          </div>
        </div>
      </div>
      <div className="fade modal-backdrop show" />
    </>
  );
};

export default UcModal;
