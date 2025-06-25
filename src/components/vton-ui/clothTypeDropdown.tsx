'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';

interface ClothTypeDropdownProps {
  value: string;
  onChange: (value: string) => void;
}

export default function ClothTypeDropdown({ value, onChange }: ClothTypeDropdownProps) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor="cloth-type">Cloth Type</Label>

      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id="cloth-type" className="w-[200px]">
          <SelectValue placeholder="Select cloth type" />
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
