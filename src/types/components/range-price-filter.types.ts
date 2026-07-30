import type { ChangeEvent, RefObject } from "react";
import type { ClassificadoItem } from "@/types/portal-dentista";

export interface PriceRange {
  min: number;
  max: number;
}

export interface RangeInputProps {
  minValue: string;
  maxValue: string;
  onMinChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onMaxChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onMinBlur: () => void;
  onMaxBlur: () => void;
}

export type ActiveRangeThumb = "min" | "max" | null;

export interface RangeSliderProps {
  minLimit: number;
  maxLimit: number;
  minValue: number;
  maxValue: number;
  activeThumb: ActiveRangeThumb;
  tooltipValue: string;
  tooltipLeftPercent: number;
  onSliderChange: (nextMin: number, nextMax: number) => void;
  onThumbActiveChange: (thumb: ActiveRangeThumb) => void;
}

export interface RangePriceProps {
  minValue: string;
  maxValue: string;
  minLimit: number;
  maxLimit: number;
  minNumericValue: number;
  maxNumericValue: number;
  activeThumb: ActiveRangeThumb;
  tooltipValue: string;
  tooltipLeftPercent: number;
  onMinChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onMaxChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onMinBlur: () => void;
  onMaxBlur: () => void;
  onSliderChange: (nextMin: number, nextMax: number) => void;
  onThumbActiveChange: (thumb: ActiveRangeThumb) => void;
  onCancel: () => void;
  onApply: () => void;
}

export interface UseRangePriceFilterParams {
  items: ClassificadoItem[];
  appliedRange: PriceRange | null;
  isOpen: boolean;
  onApplyRange: (nextRange: PriceRange | null) => void;
  onRequestClose: () => void;
}

export interface UseRangePriceFilterReturn {
  minLimit: number;
  maxLimit: number;
  minNumericValue: number;
  maxNumericValue: number;
  minValue: string;
  maxValue: string;
  activeThumb: ActiveRangeThumb;
  tooltipValue: string;
  tooltipLeftPercent: number;
  onMinChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onMaxChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onMinBlur: () => void;
  onMaxBlur: () => void;
  onSliderChange: (nextMin: number, nextMax: number) => void;
  onThumbActiveChange: (thumb: ActiveRangeThumb) => void;
  onCancel: () => void;
  onApply: () => void;
}

export interface PriceFilterDropdownControl {
  containerRef: RefObject<HTMLDivElement | null>;
  isOpen: boolean;
  setIsOpen: (nextValue: boolean) => void;
  toggle: () => void;
  close: () => void;
}
