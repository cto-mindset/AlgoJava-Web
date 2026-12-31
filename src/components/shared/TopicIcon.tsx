import {
  IconArrowsSort,
  IconBinaryTree,
  IconChartBar,
  IconCube,
  IconHash,
  IconLayersSubtract,
  IconLetterT,
  IconLink,
  IconNetwork,
  IconPyramid,
  IconRefresh,
  IconRocket,
  IconSearch,
} from "@tabler/icons-react";
import type { TopicIconName } from "@/data/topics";

interface TopicIconProps {
  name: TopicIconName;
  size?: number;
}

export function TopicIcon({ name, size = 18 }: TopicIconProps) {
  switch (name) {
    case "rocket":
      return <IconRocket size={size} />;
    case "letter-t":
      return <IconLetterT size={size} />;
    case "cube":
      return <IconCube size={size} />;
    case "layers":
      return <IconLayersSubtract size={size} />;
    case "hash":
      return <IconHash size={size} />;
    case "binary-tree":
      return <IconBinaryTree size={size} />;
    case "arrows-sort":
      return <IconArrowsSort size={size} />;
    case "search":
      return <IconSearch size={size} />;
    case "refresh":
      return <IconRefresh size={size} />;
    case "chart-bar":
      return <IconChartBar size={size} />;
    case "link":
      return <IconLink size={size} />;
    case "network":
      return <IconNetwork size={size} />;
    case "pyramid":
      return <IconPyramid size={size} />;
  }
}
