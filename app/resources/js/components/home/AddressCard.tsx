import { Phone, Clock, Mail } from 'lucide-react';
import { memo, useCallback } from 'react';
import type { PickupPointData } from '@/types/pickupPoint';

interface AddressCardProps {
  address: PickupPointData;
     onClick: (address: PickupPointData) => void;
}

const AddressCard = memo(function AddressCard({ address, onClick }: AddressCardProps) {
  const handleClick = useCallback(() => {
    onClick(address);
  }, [onClick, address])

  return (
    <div
      onClick={handleClick}
      className="bg-white p-4 shadow-sm rounded-md text-sm space-y-1.5 border border-[#D0D5DD] cursor-pointer transition-shadow duration-150 hover:shadow-md"
    >
      <p className="font-medium text-ts-text-primary">{address.address}</p>
      {address.description && (
        <p className="text-ts-text-secondary text-xs">{address.description}</p>
      )}
      {address.phone && (
        <p className="flex items-center gap-1.5">
          <Phone className="w-3.5 h-3.5 text-ts-text-secondary shrink-0" />
          <a
            href={`tel:${address.phone}`}
            className="text-ts-text-primary hover:text-ts-brand-blue transition-colors"
          >
            {address.phone}
          </a>
        </p>
      )}
      {address.email && (
        <p className="flex items-center gap-1.5">
          <Mail className="w-3.5 h-3.5 text-ts-text-secondary shrink-0" />
          <a
            href={`mailto:${address.email}`}
            className="text-ts-text-primary hover:text-ts-brand-blue transition-colors"
          >
            {address.email}
          </a>
        </p>
      )}
      {address.opening_hours && (
        <p className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-ts-text-secondary shrink-0" />
          <span className="text-ts-text-secondary">{address.opening_hours.split('\n')[0]}</span>
        </p>
      )}
    </div>
  );
});

export { AddressCard };
