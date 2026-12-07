import { Chip } from '@heroui/react';

const colorByStatus = {
  active: 'success',
  paused: 'warning',
  prospect: 'default',
};

export default function StatusChip({ status }) {
  return (
    <Chip size="sm" variant="flat" color={colorByStatus[status] ?? 'default'} className="capitalize">
      {status}
    </Chip>
  );
}