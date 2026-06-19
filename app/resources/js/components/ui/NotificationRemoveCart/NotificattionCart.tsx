import { useRef, useState, useEffect } from 'react';
import { X, Trash2 } from 'lucide-react';

interface NotificationCartProps {
  titleArial: string;
  onCancel?: () => void;
  onConfirm?: () => void;
}

export default function NotificationCart({ 
  titleArial, 
  onCancel, 
  onConfirm
}: NotificationCartProps) {
  const [isModal, setIsModal] = useState(false);

  const handleOpen = () => {
    setIsModal(true);
  };

  const handleCancel = () => {
    setIsModal(false);
    onCancel?.();
  };

  const handleConfirm = () => {
    setIsModal(false);
    onConfirm?.();
  };

  return (
    <>
      <button
        onClick={handleOpen}
        className="flex items-center justify-center w-9 h-9 rounded-md transition-all duration-150 hover:bg-ts-brand-red/[0.08] focus:outline-none focus:ring-2 focus:ring-ts-brand-red focus:ring-offset-2 text-ts-brand-red"
        title={titleArial}
        aria-label={titleArial}
      >
        <Trash2 className="w-4 h-4" />
      </button>

      {isModal && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-10">
          <div className="bg-white rounded-lg shadow-2xl max-w-md w-full mx-4 p-6 transform transition-all animate-in fade-in zoom-in duration-200">
           
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
                  <Trash2 className="w-5 h-5 text-ts-brand-red" />
                </div>
                <h3 className="text-lg font-semibold text-ts-text-primary">
                  Удаление товара
                </h3>
              </div>
              <button
                onClick={handleCancel}
                className="text-ts-text-secondary hover:text-ts-text-primary transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

       
            <p className="text-ts-text-secondary mb-6">
              Вы уверены, что хотите удалить товар <strong className="text-ts-text-primary">{titleArial}</strong>?
            </p>

            <div className="flex items-center gap-3">
              <button
                onClick={handleConfirm}
                className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-ts-brand-red hover:bg-ts-brand-red-hover rounded-lg transition-colors"
              >
                Удалить
              </button>
              <button
                onClick={handleCancel}
                className="flex-1 px-4 py-2.5 text-sm font-medium text-ts-text-primary bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                Отменить
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}