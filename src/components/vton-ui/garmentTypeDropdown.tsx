'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';

interface GarmentTypeDropdownProps {
  value: string | undefined;
  onChange: (value: string) => void;
}

export default function GarmentTypeDropdown({ value, onChange }: GarmentTypeDropdownProps) {

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor="garment-type">Garment Type</Label>

      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id="garment-type" className="w-[200px]">
          <SelectValue placeholder="Select garment type" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="upper">Upper</SelectItem>
          <SelectItem value="lower">Lower</SelectItem>
          <SelectItem value="overall">Overall</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
