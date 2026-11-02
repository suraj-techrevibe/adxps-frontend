import {
  BaselineIcon,
  CheckIcon,
  ChevronDownIcon,
  PaintBucketIcon,
} from "lucide-react";
import * as React from "react";
import { useTheme } from "next-themes";
import type { Editor } from "@tiptap/react";
import type { VariantProps } from "class-variance-authority";

import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@workspace/ui/components/popover";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@workspace/ui/components/toggle-group";
import type { toggleVariants } from "@workspace/ui/components/toggle";

import { ToolbarButton } from "../toolbar-button";

interface ColorItem {
  cssVar: string;
  label: string;
  darkLabel?: string;
}

interface ColorPalette {
  label: string;
  colors: ColorItem[];
  inverse: string;
}

const COLORS: ColorPalette[] = [
  {
    label: "Palette 1",
    inverse: "var(--background)",
    colors: [
      { cssVar: "var(--foreground)", label: "Default" },
      { cssVar: "var(--mt-accent-bold-blue)", label: "Bold blue" },
      { cssVar: "var(--mt-accent-bold-teal)", label: "Bold teal" },
      { cssVar: "var(--mt-accent-bold-green)", label: "Bold green" },
      { cssVar: "var(--mt-accent-bold-orange)", label: "Bold orange" },
      { cssVar: "var(--mt-accent-bold-red)", label: "Bold red" },
      { cssVar: "var(--mt-accent-bold-purple)", label: "Bold purple" },
    ],
  },
  {
    label: "Palette 2",
    inverse: "var(--background)",
    colors: [
      { cssVar: "var(--mt-accent-gray)", label: "Gray" },
      { cssVar: "var(--mt-accent-blue)", label: "Blue" },
      { cssVar: "var(--mt-accent-teal)", label: "Teal" },
      { cssVar: "var(--mt-accent-green)", label: "Green" },
      { cssVar: "var(--mt-accent-orange)", label: "Orange" },
      { cssVar: "var(--mt-accent-red)", label: "Red" },
      { cssVar: "var(--mt-accent-purple)", label: "Purple" },
    ],
  },
  {
    label: "Palette 3",
    inverse: "var(--foreground)",
    colors: [
      { cssVar: "var(--background)", label: "White", darkLabel: "Black" },
      { cssVar: "var(--mt-accent-blue-subtler)", label: "Blue subtle" },
      { cssVar: "var(--mt-accent-teal-subtler)", label: "Teal subtle" },
      { cssVar: "var(--mt-accent-green-subtler)", label: "Green subtle" },
      { cssVar: "var(--mt-accent-yellow-subtler)", label: "Yellow subtle" },
      { cssVar: "var(--mt-accent-red-subtler)", label: "Red subtle" },
      { cssVar: "var(--mt-accent-purple-subtler)", label: "Purple subtle" },
    ],
  },
];

const MemoizedColorButton = React.memo<{
  color: ColorItem;
  isSelected: boolean;
  inverse: string;
  onClick: (value: string) => void;
}>(({ color, isSelected, inverse, onClick }) => {
  const { resolvedTheme } = useTheme();
  const label =
    resolvedTheme === "dark" && color.darkLabel ? color.darkLabel : color.label;

  return (
    <ToggleGroupItem
      tabIndex={0}
      className="relative size-7 rounded-md p-0 border"
      value={color.cssVar}
      aria-label={label}
      style={{ backgroundColor: color.cssVar }}
      onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        onClick(color.cssVar);
      }}
    >
      {isSelected && (
        <CheckIcon
          className="absolute inset-0 m-auto size-4"
          style={{ color: inverse }}
        />
      )}
    </ToggleGroupItem>
  );
});

MemoizedColorButton.displayName = "MemoizedColorButton";

const MemoizedColorPicker = React.memo<{
  palette: ColorPalette;
  selectedColor: string;
  inverse: string;
  onColorChange: (value: string) => void;
}>(({ palette, selectedColor, inverse, onColorChange }) => (
  <ToggleGroup
    type="single"
    value={selectedColor}
    onValueChange={(value: string) => {
      if (value) onColorChange(value);
    }}
    className="gap-1.5"
  >
    {palette.colors.map((color, index) => (
      <MemoizedColorButton
        key={index}
        inverse={inverse}
        color={color}
        isSelected={selectedColor === color.cssVar}
        onClick={onColorChange}
      />
    ))}
  </ToggleGroup>
));

MemoizedColorPicker.displayName = "MemoizedColorPicker";
interface SectionThreeProps extends VariantProps<typeof toggleVariants> {
  editor: Editor;
}

export const TextColorButton: React.FC<SectionThreeProps> = ({
  editor,
  size,
  variant,
}) => {
  const color =
    editor.getAttributes("textStyle")?.color || "hsl(var(--foreground))";
  const [selectedColor, setSelectedColor] = React.useState(color);

  const handleColorChange = React.useCallback(
    (value: string) => {
      setSelectedColor(value);
      if (editor.state.storedMarks) {
        const textStyleMarkType = editor.schema.marks.textStyle;
        if (textStyleMarkType) {
          editor.view.dispatch(
            editor.state.tr.removeStoredMark(textStyleMarkType)
          );
        }
      }

      setTimeout(() => {
        editor.chain().setColor(value).run();
      }, 0);
    },
    [editor]
  );

  React.useEffect(() => {
    setSelectedColor(color);
  }, [color]);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <ToolbarButton
          tooltip="Text color"
          aria-label="Text color"
          className="gap-0"
          size={size}
          variant={variant}
        >
          <BaselineIcon className="size-4" />
          <ChevronDownIcon className="size-4" />
        </ToolbarButton>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-full">
        <div className="space-y-1.5">
          {COLORS.map((palette, index) => (
            <MemoizedColorPicker
              key={index}
              palette={palette}
              inverse={palette.inverse}
              selectedColor={selectedColor}
              onColorChange={handleColorChange}
            />
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};

export const HighlightButton: React.FC<SectionThreeProps> = ({
  editor,
  size,
  variant,
}) => {
  const color =
    editor.getAttributes("highlight")?.color || "hsl(var(--foreground))";
  const [selectedHighlightColor, setSelectedHighlightColor] =
    React.useState(color);

  const handleColorHighlight = React.useCallback(
    (value: string) => {
      setSelectedHighlightColor(value);
      if (editor.state.storedMarks) {
        const highlightMarkType = editor.schema.marks.highlight;
        if (highlightMarkType) {
          editor.view.dispatch(
            editor.state.tr.removeStoredMark(highlightMarkType)
          );
        }
      }

      setTimeout(() => {
        editor.chain().setHighlight({ color: value }).run();
      }, 0);
    },
    [editor]
  );

  React.useEffect(() => {
    setSelectedHighlightColor(color);
  }, [color]);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <ToolbarButton
          tooltip="Background color"
          aria-label="Background color"
          className="gap-0"
          size={size}
          variant={variant}
        >
          <PaintBucketIcon className="size-4" />
          <ChevronDownIcon className="size-4" />
        </ToolbarButton>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-full">
        <div className="space-y-1.5">
          {COLORS.map((palette, index) => (
            <MemoizedColorPicker
              key={index}
              palette={palette}
              inverse={palette.inverse}
              selectedColor={selectedHighlightColor}
              onColorChange={handleColorHighlight}
            />
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};

export const SectionThree: React.FC<SectionThreeProps> = ({
  editor,
  size,
  variant,
}) => {
  return (
    <div className="flex gap-0.5">
      <TextColorButton editor={editor} size={size} variant={variant} />
      <HighlightButton editor={editor} size={size} variant={variant} />
    </div>
  );
};

SectionThree.displayName = "SectionThree";

export default SectionThree;
